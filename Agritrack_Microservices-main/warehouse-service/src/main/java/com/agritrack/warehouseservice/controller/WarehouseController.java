package com.agritrack.warehouseservice.controller;

import com.agritrack.warehouseservice.api.ApiResponse;
import com.agritrack.warehouseservice.dto.request.*;
import com.agritrack.warehouseservice.dto.response.*;
import com.agritrack.warehouseservice.service.WarehouseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/warehouses")
@RequiredArgsConstructor
public class WarehouseController {
    private final WarehouseService warehouseService;

    @PostMapping("/create")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<WarehouseResponse>> create(@RequestBody WarehouseCreateRequest req) {
        return new ResponseEntity<>(new ApiResponse<>(true, "Warehouse created", warehouseService.createWarehouse(req)),
                HttpStatus.CREATED);
    }

    @PutMapping("/{id}/update")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<WarehouseResponse>> update(@PathVariable Long id,
            @RequestBody WarehouseUpdateRequest req) {
        return ResponseEntity
                .ok(new ApiResponse<>(true, "Warehouse updated", warehouseService.updateWarehouse(id, req)));
    }

    @GetMapping("/list")
    @PreAuthorize("hasAnyRole('WAREHOUSE','FARMER','INSPECTOR','DISPATCHER','ADMIN','AUDITOR')")
    public ResponseEntity<ApiResponse<List<WarehouseResponse>>> getAll() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Warehouses fetched", warehouseService.getAllWarehouses()));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('WAREHOUSE','FARMER','INSPECTOR','DISPATCHER','ADMIN','AUDITOR')")
    public ResponseEntity<ApiResponse<WarehouseResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(new ApiResponse<>(true, "Warehouse fetched", warehouseService.getWarehouseById(id)));
    }

    @PostMapping("/{id}/slots/create")
    @PreAuthorize("hasAnyRole('WAREHOUSE','ADMIN')")
    public ResponseEntity<ApiResponse<StorageSlotResponse>> createSlot(@PathVariable Long id,
            @RequestBody StorageSlotCreateRequest req) {
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Slot created", warehouseService.createStorageSlot(id, req)),
                HttpStatus.CREATED);
    }

    @PutMapping("/slots/{id}/update")
    @PreAuthorize("hasAnyRole('WAREHOUSE','ADMIN')")
    public ResponseEntity<ApiResponse<StorageSlotResponse>> updateSlot(@PathVariable Long id,
            @RequestBody StorageSlotUpdateRequest req) {
        return ResponseEntity.ok(new ApiResponse<>(true, "Slot updated", warehouseService.updateStorageSlot(id, req)));
    }

    @GetMapping("/{id}/slots/list")
    @PreAuthorize("hasAnyRole('WAREHOUSE','INSPECTOR','ADMIN','AUDITOR')")
    public ResponseEntity<ApiResponse<List<StorageSlotResponse>>> slots(@PathVariable Long id) {
        return ResponseEntity.ok(new ApiResponse<>(true, "Slots fetched", warehouseService.getSlotsByWarehouse(id)));
    }

    @PutMapping("/slots/{id}/assign")
    @PreAuthorize("hasAnyRole('WAREHOUSE','ADMIN')")
    public ResponseEntity<ApiResponse<StorageSlotResponse>> assign(@PathVariable Long id,
            @RequestBody SlotAssignRequest req) {
        return ResponseEntity.ok(new ApiResponse<>(true, "Slot assigned", warehouseService.assignSlot(id, req)));
    }

    @PostMapping("/slots/{id}/conditions/log")
    @PreAuthorize("hasAnyRole('WAREHOUSE','ADMIN')")
    public ResponseEntity<ApiResponse<ConditionLogResponse>> logCondition(@PathVariable Long id,
            @RequestBody ConditionLogRequest req) {
        return new ResponseEntity<>(new ApiResponse<>(true, "Condition logged", warehouseService.logCondition(id, req)),
                HttpStatus.CREATED);
    }

    @GetMapping("/slots/{id}/conditions/list")
    @PreAuthorize("hasAnyRole('WAREHOUSE','INSPECTOR','ADMIN','AUDITOR')")
    public ResponseEntity<ApiResponse<List<ConditionLogResponse>>> conditions(@PathVariable Long id) {
        return ResponseEntity
                .ok(new ApiResponse<>(true, "Condition logs fetched", warehouseService.getConditionLogs(id)));
    }

    @PostMapping("/{id}/stock-movements/create")
    @PreAuthorize("hasAnyRole('WAREHOUSE','ADMIN')")
    public ResponseEntity<ApiResponse<StockMovementResponse>> stockMovement(@PathVariable Long id,
            @RequestBody StockMovementCreateRequest req) {
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Stock movement recorded", warehouseService.createStockMovement(id, req)),
                HttpStatus.CREATED);
    }

    @GetMapping("/{id}/stock-movements/list")
    @PreAuthorize("hasAnyRole('WAREHOUSE','INSPECTOR','ADMIN','AUDITOR')")
    public ResponseEntity<ApiResponse<List<StockMovementResponse>>> stockMovements(@PathVariable Long id) {
        return ResponseEntity
                .ok(new ApiResponse<>(true, "Stock movements fetched", warehouseService.getStockMovements(id)));
    }
}
