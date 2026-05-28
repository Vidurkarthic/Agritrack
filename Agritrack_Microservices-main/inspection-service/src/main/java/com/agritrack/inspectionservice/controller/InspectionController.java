package com.agritrack.inspectionservice.controller;

import com.agritrack.inspectionservice.api.ApiResponse;
import com.agritrack.inspectionservice.dto.request.*;
import com.agritrack.inspectionservice.dto.response.*;
import com.agritrack.inspectionservice.entity.*;
import com.agritrack.inspectionservice.exception.ResourceNotFoundException;
import com.agritrack.inspectionservice.feign.*;
import com.agritrack.inspectionservice.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequiredArgsConstructor
public class InspectionController {
    private final InspectionRepository inspectionRepo;
    private final SpoilageRecordRepository spoilageRepo;
    private final ComplianceCertificateRepository certRepo;
    private final FarmerServiceClient farmerClient;
    private final AuthServiceClient authClient;
    private final NotificationClient notificationClient;

    private void notify(String message, String category, Long entityId, Long targetUserId) {
        try {
            Map<String, Object> body = new HashMap<>();
            body.put("message", message);
            body.put("category", category);
            if (entityId != null) body.put("entityId", entityId);
            if (targetUserId != null) body.put("targetUserId", targetUserId);
            notificationClient.autoNotify(body);
        } catch (Exception ignored) {
        }
    }

    private String getUserName(Long id) {
        try {
            Map<String, Object> u = authClient.getUserById(id);
            return u != null ? (String) u.get("name") : "Unknown";
        } catch (Exception e) {
            return "Unknown";
        }
    }

    private String getProduceType(Long consignmentId) {
        try {
            Map<String, Object> c = farmerClient.getConsignmentById(consignmentId);
            return c != null ? (String) c.get("produceType") : "Unknown";
        } catch (Exception e) {
            return "Unknown";
        }
    }

    // Inspections
    @PostMapping("/inspections/create")
    @PreAuthorize("hasAnyRole('INSPECTOR','ADMIN')")
    public ResponseEntity<ApiResponse<InspectionResponse>> createInspection(@RequestBody InspectionCreateRequest req) {
        Inspection i = new Inspection();
        i.setConsignmentId(req.getConsignmentId());
        i.setInspectorId(req.getInspectorId());
        i.setPerformedAt(LocalDateTime.now());
        i.setConditionRating(req.getConditionRating());
        i.setFindings(req.getFindings());
        i.setStatus(Inspection.InspectionStatus.COMPLETED);
        Inspection saved = inspectionRepo.save(i);
        InspectionResponse r = new InspectionResponse();
        r.setInspectionId(saved.getInspectionId());
        r.setConsignmentId(saved.getConsignmentId());
        r.setProduceType(getProduceType(saved.getConsignmentId()));
        r.setInspectorId(saved.getInspectorId());
        r.setInspectorName(getUserName(saved.getInspectorId()));
        r.setPerformedAt(saved.getPerformedAt());
        r.setConditionRating(saved.getConditionRating());
        r.setFindings(saved.getFindings());
        r.setStatus(saved.getStatus().name());
        notify("Inspection completed on consignment #" + saved.getConsignmentId()
                        + " (rating: " + saved.getConditionRating() + ")",
                "CONSIGNMENT", saved.getInspectionId(), saved.getInspectorId());
        return new ResponseEntity<>(new ApiResponse<>(true, "Inspection created", r), HttpStatus.CREATED);
    }

    @GetMapping("/inspections/{id}")
    @PreAuthorize("hasAnyRole('INSPECTOR','FARMER','WAREHOUSE','AUDITOR','ADMIN')")
    public ResponseEntity<ApiResponse<InspectionResponse>> getInspection(@PathVariable Long id) {
        Inspection i = inspectionRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Inspection", "id", id));
        InspectionResponse r = new InspectionResponse();
        r.setInspectionId(i.getInspectionId());
        r.setConsignmentId(i.getConsignmentId());
        r.setProduceType(getProduceType(i.getConsignmentId()));
        r.setInspectorId(i.getInspectorId());
        r.setInspectorName(getUserName(i.getInspectorId()));
        r.setPerformedAt(i.getPerformedAt());
        r.setConditionRating(i.getConditionRating());
        r.setFindings(i.getFindings());
        r.setPhotoUri(i.getPhotoUri());
        r.setStatus(i.getStatus().name());
        return ResponseEntity.ok(new ApiResponse<>(true, "Inspection fetched", r));
    }

    @GetMapping("/inspections/list")
    @PreAuthorize("hasAnyRole('INSPECTOR','AUDITOR','ADMIN')")
    public ResponseEntity<ApiResponse<List<InspectionResponse>>> allInspections() {
        return ResponseEntity
                .ok(new ApiResponse<>(true, "Inspections fetched", inspectionRepo.findAll().stream().map(i -> {
                    InspectionResponse r = new InspectionResponse();
                    r.setInspectionId(i.getInspectionId());
                    r.setConsignmentId(i.getConsignmentId());
                    r.setInspectorId(i.getInspectorId());
                    r.setPerformedAt(i.getPerformedAt());
                    r.setConditionRating(i.getConditionRating());
                    r.setFindings(i.getFindings());
                    r.setStatus(i.getStatus().name());
                    return r;
                }).collect(Collectors.toList())));
    }

    // Spoilage
    @PostMapping("/spoilage/create")
    @PreAuthorize("hasAnyRole('INSPECTOR','ADMIN')")
    public ResponseEntity<ApiResponse<SpoilageRecordResponse>> createSpoilage(@RequestBody SpoilageCreateRequest req) {
        SpoilageRecord s = new SpoilageRecord();
        s.setConsignmentId(req.getConsignmentId());
        s.setQuantityKg(req.getQuantityKg());
        s.setReason(req.getReason());
        s.setInspectorId(req.getInspectorId());
        s.setRecordedAt(LocalDateTime.now());
        SpoilageRecord saved = spoilageRepo.save(s);
        try {
            farmerClient.updateConsignmentStatus(req.getConsignmentId(), Map.of("status", "SPOILED"));
        } catch (Exception e) {
            /* log */ }
        SpoilageRecordResponse r = new SpoilageRecordResponse();
        r.setSpoilageId(saved.getSpoilageId());
        r.setConsignmentId(saved.getConsignmentId());
        r.setProduceType(getProduceType(saved.getConsignmentId()));
        r.setRecordedAt(saved.getRecordedAt());
        r.setQuantityKg(saved.getQuantityKg());
        r.setReason(saved.getReason());
        if (saved.getInspectorId() != null) {
            r.setInspectorId(saved.getInspectorId());
            r.setInspectorName(getUserName(saved.getInspectorId()));
        }
        notify("SPOILAGE: " + saved.getQuantityKg() + "kg lost on consignment #" + saved.getConsignmentId()
                        + " (" + saved.getReason() + ")",
                "CONSIGNMENT", saved.getSpoilageId(), saved.getInspectorId());
        return new ResponseEntity<>(new ApiResponse<>(true, "Spoilage created", r), HttpStatus.CREATED);
    }

    @GetMapping("/spoilage/list")
    @PreAuthorize("hasAnyRole('INSPECTOR','AUDITOR','ADMIN')")
    public ResponseEntity<ApiResponse<List<SpoilageRecordResponse>>> allSpoilage() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Spoilage fetched", spoilageRepo.findAll().stream().map(s -> {
            SpoilageRecordResponse r = new SpoilageRecordResponse();
            r.setSpoilageId(s.getSpoilageId());
            r.setConsignmentId(s.getConsignmentId());
            r.setRecordedAt(s.getRecordedAt());
            r.setQuantityKg(s.getQuantityKg());
            r.setReason(s.getReason());
            return r;
        }).collect(Collectors.toList())));
    }

    // Compliance
    @PostMapping("/compliance/certificates/create")
    @PreAuthorize("hasAnyRole('INSPECTOR','AUDITOR','ADMIN')")
    public ResponseEntity<ApiResponse<ComplianceCertificateResponse>> createCert(
            @RequestBody ComplianceCertificateCreateRequest req) {
        ComplianceCertificate c = new ComplianceCertificate();
        c.setConsignmentId(req.getConsignmentId());
        c.setIssuedBy(req.getIssuedBy());
        c.setIssuedAt(LocalDateTime.now());
        c.setFileUri(req.getFileUri());
        c.setStatus(ComplianceCertificate.Status.ACTIVE);
        ComplianceCertificate saved = certRepo.save(c);
        ComplianceCertificateResponse r = new ComplianceCertificateResponse();
        r.setCertId(saved.getCertId());
        r.setConsignmentId(saved.getConsignmentId());
        r.setProduceType(getProduceType(saved.getConsignmentId()));
        r.setIssuedBy(saved.getIssuedBy());
        r.setIssuedAt(saved.getIssuedAt());
        r.setFileUri(saved.getFileUri());
        r.setStatus(saved.getStatus().name());
        notify("Compliance certificate issued by " + saved.getIssuedBy()
                        + " for consignment #" + saved.getConsignmentId(),
                "CONSIGNMENT", saved.getCertId(), null);
        return new ResponseEntity<>(new ApiResponse<>(true, "Certificate created", r), HttpStatus.CREATED);
    }

    @GetMapping("/compliance/certificates/list")
    @PreAuthorize("hasAnyRole('INSPECTOR','AUDITOR','FARMER','ADMIN')")
    public ResponseEntity<ApiResponse<List<ComplianceCertificateResponse>>> allCerts() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Certificates fetched", certRepo.findAll().stream().map(c -> {
            ComplianceCertificateResponse r = new ComplianceCertificateResponse();
            r.setCertId(c.getCertId());
            r.setConsignmentId(c.getConsignmentId());
            r.setIssuedBy(c.getIssuedBy());
            r.setIssuedAt(c.getIssuedAt());
            r.setFileUri(c.getFileUri());
            r.setStatus(c.getStatus().name());
            return r;
        }).collect(Collectors.toList())));
    }

    @GetMapping("/compliance/certificates/{id}")
    @PreAuthorize("hasAnyRole('INSPECTOR','AUDITOR','FARMER','ADMIN')")
    public ResponseEntity<ApiResponse<ComplianceCertificateResponse>> getCert(@PathVariable Long id) {
        ComplianceCertificate c = certRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Certificate", "id", id));
        ComplianceCertificateResponse r = new ComplianceCertificateResponse();
        r.setCertId(c.getCertId());
        r.setConsignmentId(c.getConsignmentId());
        r.setIssuedBy(c.getIssuedBy());
        r.setIssuedAt(c.getIssuedAt());
        r.setFileUri(c.getFileUri());
        r.setStatus(c.getStatus().name());
        return ResponseEntity.ok(new ApiResponse<>(true, "Certificate fetched", r));
    }
}
