package com.agritrack.warehouseservice.service;
import com.agritrack.warehouseservice.dto.request.*;
import com.agritrack.warehouseservice.dto.response.*;
import java.util.List;
public interface WarehouseService {
    WarehouseResponse createWarehouse(WarehouseCreateRequest request);
    WarehouseResponse updateWarehouse(Long id, WarehouseUpdateRequest request);
    List<WarehouseResponse> getAllWarehouses();
    WarehouseResponse getWarehouseById(Long id);
    StorageSlotResponse createStorageSlot(Long warehouseId, StorageSlotCreateRequest request);
    StorageSlotResponse updateStorageSlot(Long slotId, StorageSlotUpdateRequest request);
    List<StorageSlotResponse> getSlotsByWarehouse(Long warehouseId);
    StorageSlotResponse assignSlot(Long slotId, SlotAssignRequest request);
    ConditionLogResponse logCondition(Long slotId, ConditionLogRequest request);
    List<ConditionLogResponse> getConditionLogs(Long slotId);
    StockMovementResponse createStockMovement(Long warehouseId, StockMovementCreateRequest request);
    List<StockMovementResponse> getStockMovements(Long warehouseId);
}
