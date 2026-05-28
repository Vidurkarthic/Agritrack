package com.agritrack.warehouseservice.mapper;

import com.agritrack.warehouseservice.dto.request.StorageSlotCreateRequest;
import com.agritrack.warehouseservice.dto.response.StorageSlotResponse;
import com.agritrack.warehouseservice.entity.StorageSlot;
import com.agritrack.warehouseservice.entity.Warehouse;
import org.springframework.stereotype.Component;

@Component
public class StorageSlotMapper {
    public StorageSlot toEntity(StorageSlotCreateRequest req, Warehouse warehouse) {
        StorageSlot s = new StorageSlot();
        s.setWarehouse(warehouse);
        s.setSlotCode(req.getSlotCode());
        s.setCapacityKg(req.getCapacityKg());
        s.setStatus(StorageSlot.SlotStatus.AVAILABLE);
        return s;
    }

    public StorageSlotResponse toResponse(StorageSlot s) {
        StorageSlotResponse r = new StorageSlotResponse();
        r.setSlotId(s.getSlotId());
        r.setWarehouseId(s.getWarehouse().getWarehouseId());
        r.setWarehouseName(s.getWarehouse().getName());
        r.setSlotCode(s.getSlotCode());
        r.setCapacityKg(s.getCapacityKg());
        r.setStatus(s.getStatus().name());
        r.setOccupiedByConsignmentId(s.getOccupiedByConsignmentId());
        return r;
    }
}
