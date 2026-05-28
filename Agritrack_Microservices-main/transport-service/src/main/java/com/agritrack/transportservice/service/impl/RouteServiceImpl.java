package com.agritrack.transportservice.service.impl;

import com.agritrack.transportservice.dto.request.*;
import com.agritrack.transportservice.dto.response.*;
import com.agritrack.transportservice.entity.*;
import com.agritrack.transportservice.exception.*;
import com.agritrack.transportservice.feign.AuthServiceClient;
import com.agritrack.transportservice.mapper.*;
import com.agritrack.transportservice.repository.*;
import com.agritrack.transportservice.service.NotificationHelper;
import com.agritrack.transportservice.service.RouteService;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RouteServiceImpl implements RouteService {
    private final RoutePlanRepository routePlanRepository;
    private final LoadAssignmentRepository loadAssignmentRepository;
    private final VehicleRepository vehicleRepository;
    private final RoutePlanMapper routePlanMapper;
    private final LoadAssignmentMapper loadAssignmentMapper;
    private final AuthServiceClient authServiceClient;
    private final NotificationHelper notifier;

    private String getDispatcherName(Long dispatcherId) {
        try {
            Map<String, Object> user = authServiceClient.getUserById(dispatcherId);
            return user != null ? (String) user.get("name") : "Unknown";
        } catch (Exception e) {
            return "Unknown";
        }
    }

    @Override
    public RoutePlanResponse createRoute(RoutePlanCreateRequest req) {
        Vehicle v = vehicleRepository.findById(req.getVehicleId())
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle", "id", req.getVehicleId()));
        RoutePlan route = routePlanMapper.toEntity(req, v);
        RoutePlan saved = routePlanRepository.save(route);
        notifier.notify("New route planned with vehicle " + v.getRegNumber()
                        + " (" + saved.getStartAt() + " -> " + saved.getEndAt() + ")",
                "TRANSPORT", saved.getRouteId(), saved.getDispatcherId());
        return routePlanMapper.toResponse(saved, getDispatcherName(req.getDispatcherId()));
    }

    @Override
    public RoutePlanResponse updateRoute(Long id, RoutePlanUpdateRequest req) {
        RoutePlan r = routePlanRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("RoutePlan", "id", id));
        if (req.getVehicleId() != null) {
            Vehicle v = vehicleRepository.findById(req.getVehicleId())
                    .orElseThrow(() -> new ResourceNotFoundException("Vehicle", "id", req.getVehicleId()));
            r.setVehicle(v);
        }
        if (req.getStartAt() != null)
            r.setStartAt(req.getStartAt());
        if (req.getEndAt() != null)
            r.setEndAt(req.getEndAt());
        if (req.getStopsJson() != null)
            r.setStopsJson(req.getStopsJson());
        if (req.getStatus() != null)
            r.setStatus(RoutePlan.RouteStatus.valueOf(req.getStatus()));
        return routePlanMapper.toResponse(routePlanRepository.save(r), getDispatcherName(r.getDispatcherId()));
    }

    @Override
    public RoutePlanResponse getRouteById(Long id) {
        RoutePlan r = routePlanRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("RoutePlan", "id", id));
        return routePlanMapper.toResponse(r, getDispatcherName(r.getDispatcherId()));
    }

    @Override
    public List<RoutePlanResponse> getAllRoutes() {
        return routePlanRepository.findAll().stream()
                .map(r -> routePlanMapper.toResponse(r, getDispatcherName(r.getDispatcherId())))
                .collect(Collectors.toList());
    }

    @Override
    public LoadAssignmentResponse createLoadAssignment(Long routeId, LoadAssignmentCreateRequest req) {
        RoutePlan r = routePlanRepository.findById(routeId)
                .orElseThrow(() -> new ResourceNotFoundException("RoutePlan", "id", routeId));
        LoadAssignment saved = loadAssignmentRepository.save(loadAssignmentMapper.toEntity(req, r));
        int count = req.getConsignmentIds() == null ? 0 : req.getConsignmentIds().size();
        notifier.notify("Load assignment created on route #" + routeId + " ("
                        + count + " consignment(s), " + req.getTotalWeightKg() + " kg total)",
                "TRANSPORT", saved.getAssignmentId(), r.getDispatcherId());
        return loadAssignmentMapper.toResponse(saved);
    }

    @Override
    public LoadAssignmentResponse updateLoadAssignment(Long id, LoadAssignmentUpdateRequest req) {
        LoadAssignment a = loadAssignmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("LoadAssignment", "id", id));
        if (req.getTotalWeightKg() != null)
            a.setTotalWeightKg(req.getTotalWeightKg());
        if (req.getStatus() != null)
            a.setStatus(LoadAssignment.AssignmentStatus.valueOf(req.getStatus()));
        if (req.getConsignmentIds() != null) {
            try {
                a.setConsignmentIdsJson(new ObjectMapper().writeValueAsString(req.getConsignmentIds()));
            } catch (Exception e) {
                a.setConsignmentIdsJson("[]");
            }
        }
        return loadAssignmentMapper.toResponse(loadAssignmentRepository.save(a));
    }

    @Override
    public List<LoadAssignmentResponse> getLoadAssignmentsByRoute(Long routeId) {
        return loadAssignmentRepository.findByRoutePlan_RouteId(routeId).stream()
                .map(loadAssignmentMapper::toResponse).collect(Collectors.toList());
    }

    @Override
    public List<RouteConflictResponse> detectConflicts() {
        List<RoutePlan> active = routePlanRepository.findByStatus(RoutePlan.RouteStatus.PLANNED);
        List<RouteConflictResponse> conflicts = new ArrayList<>();
        for (int i = 0; i < active.size(); i++) {
            for (int j = i + 1; j < active.size(); j++) {
                RoutePlan r1 = active.get(i), r2 = active.get(j);
                if (r1.getVehicle().getVehicleId().equals(r2.getVehicle().getVehicleId())
                        && r1.getStartAt().isBefore(r2.getEndAt()) && r2.getStartAt().isBefore(r1.getEndAt())) {
                    RouteConflictResponse c = new RouteConflictResponse();
                    c.setRouteId(r1.getRouteId());
                    c.setVehicleId(r1.getVehicle().getVehicleId());
                    c.setVehicleRegNumber(r1.getVehicle().getRegNumber());
                    c.setStartAt(r1.getStartAt());
                    c.setEndAt(r1.getEndAt());
                    c.setConflictingRouteId(r2.getRouteId());
                    c.setConflictReason("Vehicle double-booked for overlapping time window");
                    conflicts.add(c);
                }
            }
        }
        return conflicts;
    }
}
