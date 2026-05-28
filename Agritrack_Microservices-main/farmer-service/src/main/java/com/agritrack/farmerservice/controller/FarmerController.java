package com.agritrack.farmerservice.controller;

import com.agritrack.farmerservice.api.ApiResponse;
import com.agritrack.farmerservice.dto.request.*;
import com.agritrack.farmerservice.dto.response.*;
import com.agritrack.farmerservice.service.FarmerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/farmers")
@RequiredArgsConstructor
public class FarmerController {
    private final FarmerService farmerService;

    @PostMapping("/register")
    @PreAuthorize("hasAnyRole('FARMER','ADMIN')")
    public ResponseEntity<ApiResponse<FarmerResponse>> register(@RequestBody FarmerRegisterRequest request) {
        return new ResponseEntity<>(new ApiResponse<>(true, "Farmer registered", farmerService.registerFarmer(request)),
                HttpStatus.CREATED);
    }

    @GetMapping("/me")
    @PreAuthorize("hasRole('FARMER')")
    public ResponseEntity<ApiResponse<FarmerResponse>> getCurrentFarmer() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Farmer profile fetched", farmerService.getCurrentFarmer()));
    }

    @PutMapping("/{id}/update")
    @PreAuthorize("hasAnyRole('FARMER','ADMIN')")
    public ResponseEntity<ApiResponse<FarmerResponse>> update(@PathVariable Long id,
            @RequestBody FarmerUpdateRequest request) {
        return ResponseEntity.ok(new ApiResponse<>(true, "Farmer updated", farmerService.updateFarmer(id, request)));
    }

    @GetMapping("/{id}/payments")
    @PreAuthorize("hasAnyRole('FARMER','ADMIN','AUDITOR')")
    public ResponseEntity<ApiResponse<List<FarmerPaymentResponse>>> payments(@PathVariable Long id) {
        return ResponseEntity
                .ok(new ApiResponse<>(true, "Farmer payments fetched", farmerService.getFarmerPayments(id)));
    }
}
