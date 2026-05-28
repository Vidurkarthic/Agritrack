package com.agritrack.deliveryservice.controller;

import com.agritrack.deliveryservice.api.ApiResponse;
import com.agritrack.deliveryservice.dto.request.*;
import com.agritrack.deliveryservice.dto.response.*;
import com.agritrack.deliveryservice.service.DeliveryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/delivery")
@RequiredArgsConstructor
public class DeliveryController {
    private final DeliveryService deliveryService;

    @PostMapping("/manifests/create")
    @PreAuthorize("hasAnyRole('DISPATCHER','ADMIN')")
    public ResponseEntity<ApiResponse<DeliveryManifestResponse>> create(
            @RequestBody DeliveryManifestCreateRequest req) {
        return new ResponseEntity<>(new ApiResponse<>(true, "Manifest created", deliveryService.createManifest(req)),
                HttpStatus.CREATED);
    }

    @GetMapping("/manifests/{id}")
    @PreAuthorize("hasAnyRole('DISPATCHER','DRIVER','BUYER','ADMIN','AUDITOR')")
    public ResponseEntity<ApiResponse<DeliveryManifestResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(new ApiResponse<>(true, "Manifest fetched", deliveryService.getManifestById(id)));
    }

    @GetMapping("/manifests/list")
    @PreAuthorize("hasAnyRole('DISPATCHER','DRIVER','BUYER','ADMIN','AUDITOR')")
    public ResponseEntity<ApiResponse<List<DeliveryManifestResponse>>> getAll() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Manifests fetched", deliveryService.getAllManifests()));
    }

    @PutMapping("/manifests/{id}/status")
    @PreAuthorize("hasAnyRole('DISPATCHER','DRIVER','ADMIN')")
    public ResponseEntity<ApiResponse<DeliveryManifestResponse>> updateStatus(@PathVariable Long id,
            @RequestBody DeliveryManifestStatusRequest req) {
        return ResponseEntity
                .ok(new ApiResponse<>(true, "Status updated", deliveryService.updateManifestStatus(id, req)));
    }

    @PostMapping("/manifests/{id}/proof-of-receipt")
    @PreAuthorize("hasAnyRole('DRIVER','BUYER','ADMIN')")
    public ResponseEntity<ApiResponse<ProofOfReceiptResponse>> createPor(@PathVariable Long id,
            @RequestBody ProofOfReceiptRequest req) {
        return new ResponseEntity<>(
                new ApiResponse<>(true, "POR created", deliveryService.createProofOfReceipt(id, req)),
                HttpStatus.CREATED);
    }

    @GetMapping("/proof-of-receipt/{id}")
    @PreAuthorize("hasAnyRole('DRIVER','BUYER','DISPATCHER','ADMIN','AUDITOR')")
    public ResponseEntity<ApiResponse<ProofOfReceiptResponse>> getPor(@PathVariable Long id) {
        return ResponseEntity.ok(new ApiResponse<>(true, "POR fetched", deliveryService.getProofOfReceiptById(id)));
    }

    @PutMapping("/manifests/{id}/confirm")
    @PreAuthorize("hasAnyRole('DRIVER','BUYER','ADMIN')")
    public ResponseEntity<ApiResponse<DeliveryManifestResponse>> confirm(@PathVariable Long id,
            @RequestBody DeliveryConfirmRequest req) {
        return ResponseEntity
                .ok(new ApiResponse<>(true, "Delivery confirmed", deliveryService.confirmDelivery(id, req)));
    }

    @PostMapping("/trips/log")
    @PreAuthorize("hasAnyRole('DRIVER','ADMIN')")
    public ResponseEntity<ApiResponse<TripLogResponse>> logTrip(@RequestBody TripLogRequest req) {
        return new ResponseEntity<>(new ApiResponse<>(true, "Trip logged", deliveryService.logTrip(req)),
                HttpStatus.CREATED);
    }

    @GetMapping("/trips/list")
    @PreAuthorize("hasAnyRole('DRIVER','DISPATCHER','ADMIN','AUDITOR')")
    public ResponseEntity<ApiResponse<List<TripLogResponse>>> trips() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Trips fetched", deliveryService.getAllTrips()));
    }
}
