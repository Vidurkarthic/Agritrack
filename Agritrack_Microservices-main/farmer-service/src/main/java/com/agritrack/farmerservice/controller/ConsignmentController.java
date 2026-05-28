package com.agritrack.farmerservice.controller;

import com.agritrack.farmerservice.api.ApiResponse;
import com.agritrack.farmerservice.dto.request.*;
import com.agritrack.farmerservice.dto.response.*;
import com.agritrack.farmerservice.service.ConsignmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/consignments")
@RequiredArgsConstructor
public class ConsignmentController {
    private final ConsignmentService consignmentService;

    @PostMapping("/create")
    @PreAuthorize("hasRole('FARMER')")
    public ResponseEntity<ApiResponse<ConsignmentResponse>> create(@RequestBody ConsignmentCreateRequest request) {
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Consignment created", consignmentService.createConsignment(request)),
                HttpStatus.CREATED);
    }

    @PutMapping("/{id}/update")
    @PreAuthorize("hasAnyRole('FARMER','ADMIN')")
    public ResponseEntity<ApiResponse<ConsignmentResponse>> update(@PathVariable Long id,
            @RequestBody ConsignmentUpdateRequest request) {
        return ResponseEntity
                .ok(new ApiResponse<>(true, "Consignment updated", consignmentService.updateConsignment(id, request)));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('FARMER','INSPECTOR','WAREHOUSE','DISPATCHER','DRIVER','BUYER','ADMIN','AUDITOR')")
    public ResponseEntity<ApiResponse<ConsignmentResponse>> getById(@PathVariable Long id) {
        return ResponseEntity
                .ok(new ApiResponse<>(true, "Consignment fetched", consignmentService.getConsignmentById(id)));
    }

    @GetMapping("/list")
    @PreAuthorize("hasAnyRole('FARMER','INSPECTOR','WAREHOUSE','DISPATCHER','BUYER','ADMIN','AUDITOR')")
    public ResponseEntity<ApiResponse<List<ConsignmentResponse>>> getAll() {
        return ResponseEntity
                .ok(new ApiResponse<>(true, "Consignments fetched", consignmentService.getAllConsignments()));
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('FARMER','INSPECTOR','WAREHOUSE','DRIVER','DISPATCHER','ADMIN')")
    public ResponseEntity<ApiResponse<ConsignmentResponse>> updateStatus(@PathVariable Long id,
            @RequestBody ConsignmentStatusRequest request) {
        return ResponseEntity
                .ok(new ApiResponse<>(true, "Status updated", consignmentService.updateConsignmentStatus(id, request)));
    }

    @PostMapping("/{id}/intake-receipt")
    @PreAuthorize("hasAnyRole('FARMER','WAREHOUSE','ADMIN')")
    public ResponseEntity<ApiResponse<IntakeReceiptResponse>> createReceipt(@PathVariable Long id,
            @RequestBody IntakeReceiptRequest request) {
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Intake receipt created", consignmentService.createIntakeReceipt(id, request)),
                HttpStatus.CREATED);
    }

    @GetMapping("/{id}/intake-receipt/download")
    @PreAuthorize("hasAnyRole('FARMER','WAREHOUSE','ADMIN','AUDITOR')")
    public ResponseEntity<ApiResponse<IntakeReceiptResponse>> getReceipt(@PathVariable Long id) {
        return ResponseEntity
                .ok(new ApiResponse<>(true, "Intake receipt fetched", consignmentService.getIntakeReceipt(id)));
    }

    @PutMapping("/{id}/close")
    @PreAuthorize("hasAnyRole('FARMER','WAREHOUSE','ADMIN')")
    public ResponseEntity<ApiResponse<ConsignmentResponse>> close(@PathVariable Long id,
            @RequestBody ConsignmentCloseRequest request) {
        return ResponseEntity
                .ok(new ApiResponse<>(true, "Consignment closed", consignmentService.closeConsignment(id, request)));
    }

    // Internal API for other services — any authenticated principal (service-to-service Feign)
    @GetMapping("/internal/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ConsignmentResponse> getConsignmentInternal(@PathVariable Long id) {
        return ResponseEntity.ok(consignmentService.getConsignmentById(id));
    }
}
