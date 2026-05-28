package com.agritrack.warehouseservice.mapper;

import com.agritrack.warehouseservice.dto.request.WarehouseCreateRequest;
import com.agritrack.warehouseservice.dto.response.WarehouseResponse;
import com.agritrack.warehouseservice.entity.Warehouse;
import org.springframework.stereotype.Component;

@Component
public class WarehouseMapper {
    public Warehouse toEntity(WarehouseCreateRequest req) {
        Warehouse w = new Warehouse();
        w.setName(req.getName());
        w.setLocation(req.getLocation());
        w.setCapacityTon(req.getCapacityTon());
        w.setStatus(Warehouse.Status.ACTIVE);
        return w;
    }

    public WarehouseResponse toResponse(Warehouse w, int totalSlots, int occupiedSlots) {
        WarehouseResponse r = new WarehouseResponse();
        r.setWarehouseId(w.getWarehouseId());
        r.setName(w.getName());
        r.setLocation(w.getLocation());
        r.setCapacityTon(w.getCapacityTon());
        r.setStatus(w.getStatus().name());
        r.setTotalSlots(totalSlots);
        r.setOccupiedSlots(occupiedSlots);
        return r;
    }
}
