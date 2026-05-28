package com.agritrack.deliveryservice.service.impl;

import com.agritrack.deliveryservice.dto.request.*;
import com.agritrack.deliveryservice.dto.response.*;
import com.agritrack.deliveryservice.entity.*;
import com.agritrack.deliveryservice.exception.*;
import com.agritrack.deliveryservice.feign.*;
import com.agritrack.deliveryservice.repository.*;
import com.agritrack.deliveryservice.security.JwtTokenProvider;
import com.agritrack.deliveryservice.service.DeliveryService;
import com.agritrack.deliveryservice.service.NotificationHelper;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DeliveryServiceImpl implements DeliveryService {
    private final DeliveryManifestRepository manifestRepo;
    private final ProofOfReceiptRepository porRepo;
    private final TripLogRepository tripLogRepo;
    private final TransportClient transportClient;
    private final AuthServiceClient authClient;
    private final ConsignmentClient consignmentClient;
    private final JwtTokenProvider jwtTokenProvider;
    private final NotificationHelper notifier;
    private final ObjectMapper objectMapper = new ObjectMapper();

    /**
     * Push a status change down to every consignment carried by this manifest.
     * Failures are swallowed so a partial cross-service hiccup never breaks
     * the caller's response (same defensive pattern warehouse-service uses).
     */
    private void propagateStatusToConsignments(String consignmentIdsJson, String status) {
        if (consignmentIdsJson == null || consignmentIdsJson.isBlank()) return;
        try {
            List<Long> ids = objectMapper.readValue(consignmentIdsJson, new TypeReference<List<Long>>() {});
            for (Long id : ids) {
                try {
                    consignmentClient.updateConsignmentStatus(id, Map.of("status", status));
                } catch (Exception ignored) {
                    // best-effort propagation; do not fail the whole request
                }
            }
        } catch (Exception ignored) {
            // malformed JSON or empty list — nothing to do
        }
    }

    private DeliveryManifestResponse toResponse(DeliveryManifest m) {
        DeliveryManifestResponse r = new DeliveryManifestResponse();
        r.setManifestId(m.getManifestId());
        r.setRouteId(m.getRouteId());
        r.setCreatedBy(m.getCreatedBy());
        r.setCreatedAt(m.getCreatedAt());
        r.setStatus(m.getStatus().name());
        try {
            Map<String, Object> route = transportClient.getRouteById(m.getRouteId());
            Map<String, Object> data = route.containsKey("data") ? (Map<String, Object>) route.get("data") : route;
            r.setVehicleRegNumber(
                    data.get("vehicleRegNumber") != null ? data.get("vehicleRegNumber").toString() : "N/A");
        } catch (Exception e) {
            r.setVehicleRegNumber("N/A");
        }
        try {
            r.setConsignmentIds(objectMapper.readValue(m.getConsignmentIdsJson(), new TypeReference<List<Long>>() {
            }));
        } catch (Exception e) {
            r.setConsignmentIds(List.of());
        }
        return r;
    }

    @Override
    public DeliveryManifestResponse createManifest(DeliveryManifestCreateRequest req) {
        DeliveryManifest m = new DeliveryManifest();
        m.setRouteId(req.getRouteId());
        m.setCreatedBy(jwtTokenProvider.getCurrentUserEmail());
        m.setStatus(DeliveryManifest.ManifestStatus.DRAFT);
        try {
            m.setConsignmentIdsJson(objectMapper.writeValueAsString(req.getConsignmentIds()));
        } catch (JsonProcessingException e) {
            m.setConsignmentIdsJson("[]");
        }
        DeliveryManifest saved = manifestRepo.save(m);
        notifier.notify("Delivery manifest created for route #" + saved.getRouteId(),
                "DELIVERY", saved.getManifestId(), null);
        return toResponse(saved);
    }

    @Override
    public DeliveryManifestResponse getManifestById(Long id) {
        return toResponse(manifestRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("DeliveryManifest", "id", id)));
    }

    @Override
    public List<DeliveryManifestResponse> getAllManifests() {
        return manifestRepo.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Override
    public DeliveryManifestResponse updateManifestStatus(Long id, DeliveryManifestStatusRequest req) {
        DeliveryManifest m = manifestRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("DeliveryManifest", "id", id));
        if (m.getStatus() == DeliveryManifest.ManifestStatus.CLOSED)
            throw new InvalidStatusTransitionException("DeliveryManifest", "CLOSED", req.getStatus());
        m.setStatus(DeliveryManifest.ManifestStatus.valueOf(req.getStatus()));
        DeliveryManifest saved = manifestRepo.save(m);
        notifier.notify("Manifest #" + saved.getManifestId() + " status -> " + saved.getStatus().name(),
                "DELIVERY", saved.getManifestId(), null);
        // Propagate to underlying consignments owned by farmer-service.
        // Only IN_TRANSIT and DELIVERED have matching values in Consignment.ConsignmentStatus;
        // DRAFT/ISSUED/CLOSED are manifest-only states and are skipped.
        DeliveryManifest.ManifestStatus s = saved.getStatus();
        if (s == DeliveryManifest.ManifestStatus.IN_TRANSIT
                || s == DeliveryManifest.ManifestStatus.DELIVERED) {
            propagateStatusToConsignments(saved.getConsignmentIdsJson(), s.name());
        }
        return toResponse(saved);
    }

    @Override
    public ProofOfReceiptResponse createProofOfReceipt(Long manifestId, ProofOfReceiptRequest req) {
        DeliveryManifest m = manifestRepo.findById(manifestId)
                .orElseThrow(() -> new ResourceNotFoundException("DeliveryManifest", "id", manifestId));
        ProofOfReceipt por = new ProofOfReceipt();
        por.setDeliveryManifest(m);
        por.setBuyerId(req.getBuyerId());
        por.setReceivedBy(req.getReceivedBy());
        por.setReceivedAt(java.time.LocalDateTime.now());
        por.setPodUri(req.getPodUri());
        por.setPodType(ProofOfReceipt.PODType.valueOf(req.getPodType()));
        por.setStatus(ProofOfReceipt.Status.PENDING);
        ProofOfReceipt saved = porRepo.save(por);
        ProofOfReceiptResponse r = new ProofOfReceiptResponse();
        r.setReceiptId(saved.getReceiptId());
        r.setManifestId(manifestId);
        r.setBuyerId(saved.getBuyerId());
        try {
            Map<String, Object> user = authClient.getUserById(saved.getBuyerId());
            r.setBuyerName(user != null ? (String) user.get("name") : "Unknown");
        } catch (Exception e) {
            r.setBuyerName("Unknown");
        }
        r.setReceivedAt(saved.getReceivedAt());
        r.setReceivedBy(saved.getReceivedBy());
        r.setPodUri(saved.getPodUri());
        r.setPodType(saved.getPodType().name());
        r.setStatus(saved.getStatus().name());
        notifier.notify("Proof-of-receipt recorded for manifest #" + manifestId + " by " + saved.getReceivedBy(),
                "DELIVERY", saved.getReceiptId(), saved.getBuyerId());
        return r;
    }

    @Override
    public ProofOfReceiptResponse getProofOfReceiptById(Long id) {
        ProofOfReceipt p = porRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("ProofOfReceipt", "id", id));
        ProofOfReceiptResponse r = new ProofOfReceiptResponse();
        r.setReceiptId(p.getReceiptId());
        r.setManifestId(p.getDeliveryManifest().getManifestId());
        r.setBuyerId(p.getBuyerId());
        r.setReceivedAt(p.getReceivedAt());
        r.setReceivedBy(p.getReceivedBy());
        r.setPodUri(p.getPodUri());
        r.setPodType(p.getPodType().name());
        r.setStatus(p.getStatus().name());
        return r;
    }

    @Override
    public DeliveryManifestResponse confirmDelivery(Long manifestId, DeliveryConfirmRequest req) {
        DeliveryManifest m = manifestRepo.findById(manifestId)
                .orElseThrow(() -> new ResourceNotFoundException("DeliveryManifest", "id", manifestId));
        if (m.getStatus() != DeliveryManifest.ManifestStatus.DELIVERED
                && m.getStatus() != DeliveryManifest.ManifestStatus.CLOSED) {
            throw new InvalidStatusTransitionException("DeliveryManifest", m.getStatus().name(), "CLOSED");
        }
        m.setStatus(DeliveryManifest.ManifestStatus.CLOSED);
        m.setConfirmedBy(req.getConfirmedBy());
        m.setConfirmationNotes(req.getConfirmationNotes());
        m.setConfirmedAt(java.time.LocalDateTime.now());
        DeliveryManifest saved = manifestRepo.save(m);
        notifier.notify("Delivery confirmed for manifest #" + saved.getManifestId(),
                "DELIVERY", saved.getManifestId(), null);
        // Safety-net: ensure consignments end at DELIVERED even if the earlier
        // updateManifestStatus(DELIVERED) propagation failed. Consignment stays
        // at DELIVERED (not CLOSED) — closing a consignment is the farmer's action.
        propagateStatusToConsignments(saved.getConsignmentIdsJson(), "DELIVERED");
        return toResponse(saved);
    }

    @Override
    public TripLogResponse logTrip(TripLogRequest req) {
        TripLog saved = tripLogRepo.save(TripLog.builder()
                .routeId(req.getRouteId()).driverId(req.getDriverId())
                .departedAt(req.getDepartedAt()).arrivedAt(req.getArrivedAt())
                .distanceKm(req.getDistanceKm()).notes(req.getNotes()).build());
        notifier.notify("Trip logged for route #" + saved.getRouteId() + " (" + saved.getDistanceKm() + " km)",
                "DELIVERY", saved.getTripId(), saved.getDriverId());
        return toTripResponse(saved);
    }

    @Override
    public List<TripLogResponse> getAllTrips() {
        return tripLogRepo.findAllByOrderByDepartedAtDesc().stream()
                .map(this::toTripResponse).collect(Collectors.toList());
    }

    private TripLogResponse toTripResponse(TripLog t) {
        TripLogResponse r = new TripLogResponse();
        r.setTripId(t.getTripId());
        r.setRouteId(t.getRouteId());
        r.setDriverId(t.getDriverId());
        r.setDepartedAt(t.getDepartedAt());
        r.setArrivedAt(t.getArrivedAt());
        r.setDistanceKm(t.getDistanceKm());
        r.setNotes(t.getNotes());
        try {
            Map<String, Object> u = authClient.getUserById(t.getDriverId());
            r.setDriverName(u != null ? (String) u.get("name") : "Unknown");
        } catch (Exception e) {
            r.setDriverName("Unknown");
        }
        return r;
    }
}
