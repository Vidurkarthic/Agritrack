package com.agritrack.transportservice.controller;

import com.agritrack.transportservice.api.ApiResponse;
import com.agritrack.transportservice.dto.request.*;
import com.agritrack.transportservice.dto.response.*;
import com.agritrack.transportservice.service.VehicleService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/vehicles")
@RequiredArgsConstructor
public class VehicleController {
    private final VehicleService vehicleService;

    @PostMapping("/create")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<VehicleResponse>> create(@RequestBody VehicleCreateRequest req) {
        return new ResponseEntity<>(new ApiResponse<>(true, "Vehicle created", vehicleService.createVehicle(req)),
                HttpStatus.CREATED);
    }

    @PutMapping("/{id}/update")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<VehicleResponse>> update(@PathVariable Long id,
            @RequestBody VehicleUpdateRequest req) {
        return ResponseEntity.ok(new ApiResponse<>(true, "Vehicle updated", vehicleService.updateVehicle(id, req)));
    }

    @GetMapping("/list")
    @PreAuthorize("hasAnyRole('DISPATCHER','DRIVER','ADMIN','AUDITOR')")
    public ResponseEntity<ApiResponse<List<VehicleResponse>>> getAll() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Vehicles fetched", vehicleService.getAllVehicles()));
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN','DISPATCHER')")
    public ResponseEntity<ApiResponse<VehicleResponse>> status(@PathVariable Long id,
            @RequestBody VehicleStatusRequest req) {
        return ResponseEntity
                .ok(new ApiResponse<>(true, "Vehicle status updated", vehicleService.updateVehicleStatus(id, req)));
    }
}
