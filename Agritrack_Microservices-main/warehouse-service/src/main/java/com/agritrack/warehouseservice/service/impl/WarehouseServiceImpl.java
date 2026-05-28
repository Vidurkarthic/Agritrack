package com.agritrack.warehouseservice.service.impl;

import com.agritrack.warehouseservice.dto.request.*;
import com.agritrack.warehouseservice.dto.response.*;
import com.agritrack.warehouseservice.entity.*;
import com.agritrack.warehouseservice.exception.*;
import com.agritrack.warehouseservice.feign.ConsignmentClient;
import com.agritrack.warehouseservice.mapper.*;
import com.agritrack.warehouseservice.repository.*;
import com.agritrack.warehouseservice.service.NotificationHelper;
import com.agritrack.warehouseservice.service.WarehouseService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WarehouseServiceImpl implements WarehouseService {
    private final WarehouseRepository warehouseRepository;
    private final StorageSlotRepository storageSlotRepository;
    private final ConditionLogRepository conditionLogRepository;
    private final StockMovementRepository stockMovementRepository;
    private final WarehouseMapper warehouseMapper;
    private final StorageSlotMapper storageSlotMapper;
    private final ConditionLogMapper conditionLogMapper;
    private final ConsignmentClient consignmentClient;
    private final NotificationHelper notifier;

    private WarehouseResponse mapWarehouseToResponse(Warehouse w) {
        int total = (int) storageSlotRepository.countByWarehouseWarehouseId(w.getWarehouseId());
        int occupied = (int) storageSlotRepository.countByWarehouseWarehouseIdAndStatus(w.getWarehouseId(),
                StorageSlot.SlotStatus.OCCUPIED);
        return warehouseMapper.toResponse(w, total, occupied);
    }

    @Override
    public WarehouseResponse createWarehouse(WarehouseCreateRequest req) {
        Warehouse saved = warehouseRepository.save(warehouseMapper.toEntity(req));
        notifier.notify("New warehouse created: " + saved.getName(), "WAREHOUSE", saved.getWarehouseId(), null);
        return mapWarehouseToResponse(saved);
    }

    @Override
    public WarehouseResponse updateWarehouse(Long id, WarehouseUpdateRequest req) {
        Warehouse w = warehouseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Warehouse", "id", id));
        if (req.getName() != null)
            w.setName(req.getName());
        if (req.getLocation() != null)
            w.setLocation(req.getLocation());
        if (req.getCapacityTon() != null)
            w.setCapacityTon(req.getCapacityTon());
        if (req.getStatus() != null)
            w.setStatus(Warehouse.Status.valueOf(req.getStatus()));
        return mapWarehouseToResponse(warehouseRepository.save(w));
    }

    @Override
    public List<WarehouseResponse> getAllWarehouses() {
        return warehouseRepository.findAll().stream().map(this::mapWarehouseToResponse).collect(Collectors.toList());
    }

    @Override
    public WarehouseResponse getWarehouseById(Long id) {
        return mapWarehouseToResponse(warehouseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Warehouse", "id", id)));
    }

    @Override
    public StorageSlotResponse createStorageSlot(Long warehouseId, StorageSlotCreateRequest req) {
        Warehouse w = warehouseRepository.findById(warehouseId)
                .orElseThrow(() -> new ResourceNotFoundException("Warehouse", "id", warehouseId));
        if (storageSlotRepository.existsBySlotCode(req.getSlotCode()))
            throw new ConflictException("Slot code already exists");
        return storageSlotMapper.toResponse(storageSlotRepository.save(storageSlotMapper.toEntity(req, w)));
    }

    @Override
    public StorageSlotResponse updateStorageSlot(Long slotId, StorageSlotUpdateRequest req) {
        StorageSlot s = storageSlotRepository.findById(slotId)
                .orElseThrow(() -> new ResourceNotFoundException("StorageSlot", "id", slotId));
        if (req.getSlotCode() != null)
            s.setSlotCode(req.getSlotCode());
        if (req.getCapacityKg() != null)
            s.setCapacityKg(req.getCapacityKg());
        if (req.getStatus() != null)
            s.setStatus(StorageSlot.SlotStatus.valueOf(req.getStatus()));
        return storageSlotMapper.toResponse(storageSlotRepository.save(s));
    }

    @Override
    public List<StorageSlotResponse> getSlotsByWarehouse(Long warehouseId) {
        Warehouse w = warehouseRepository.findById(warehouseId)
                .orElseThrow(() -> new ResourceNotFoundException("Warehouse", "id", warehouseId));
        return storageSlotRepository.findByWarehouse(w).stream().map(storageSlotMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public StorageSlotResponse assignSlot(Long slotId, SlotAssignRequest req) {
        StorageSlot s = storageSlotRepository.findById(slotId)
                .orElseThrow(() -> new ResourceNotFoundException("StorageSlot", "id", slotId));
        if (s.getStatus() == StorageSlot.SlotStatus.OCCUPIED)
            throw new ConflictException("Slot already occupied");
        // Verify consignment exists via Feign
        consignmentClient.getConsignmentById(req.getConsignmentId());
        s.setOccupiedByConsignmentId(req.getConsignmentId());
        s.setStatus(StorageSlot.SlotStatus.OCCUPIED);
        StorageSlot updated = storageSlotRepository.save(s);
        // Update consignment status to IN_STORAGE via Feign
        consignmentClient.updateConsignmentStatus(req.getConsignmentId(), Map.of("status", "IN_STORAGE"));
        notifier.notify("Slot " + updated.getSlotCode() + " assigned to consignment #" + req.getConsignmentId(),
                "WAREHOUSE", updated.getSlotId(), null);
        return storageSlotMapper.toResponse(updated);
    }

    @Override
    public ConditionLogResponse logCondition(Long slotId, ConditionLogRequest req) {
        StorageSlot s = storageSlotRepository.findById(slotId)
                .orElseThrow(() -> new ResourceNotFoundException("StorageSlot", "id", slotId));
        ConditionLog saved = conditionLogRepository.save(conditionLogMapper.toEntity(req, s));
        if (saved.getStatus() != null && saved.getStatus() != ConditionLog.Status.NORMAL) {
            notifier.notify("Condition " + saved.getStatus().name() + " on slot " + s.getSlotCode()
                    + " (T=" + saved.getTemperatureC() + "C, H=" + saved.getHumidityPct() + "%)",
                    "WAREHOUSE", s.getSlotId(), null);
        }
        return conditionLogMapper.toResponse(saved);
    }

    @Override
    public List<ConditionLogResponse> getConditionLogs(Long slotId) {
        StorageSlot s = storageSlotRepository.findById(slotId)
                .orElseThrow(() -> new ResourceNotFoundException("StorageSlot", "id", slotId));
        return conditionLogRepository.findByStorageSlot(s).stream().map(conditionLogMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public StockMovementResponse createStockMovement(Long warehouseId, StockMovementCreateRequest req) {
        warehouseRepository.findById(warehouseId)
                .orElseThrow(() -> new ResourceNotFoundException("Warehouse", "id", warehouseId));
        StorageSlot from = storageSlotRepository.findById(req.getFromSlotId())
                .orElseThrow(() -> new ResourceNotFoundException("StorageSlot", "id", req.getFromSlotId()));
        StorageSlot to = storageSlotRepository.findById(req.getToSlotId())
                .orElseThrow(() -> new ResourceNotFoundException("StorageSlot", "id", req.getToSlotId()));
        if (to.getStatus() == StorageSlot.SlotStatus.OCCUPIED)
            throw new ConflictException("Target slot occupied");
        from.setOccupiedByConsignmentId(null);
        from.setStatus(StorageSlot.SlotStatus.AVAILABLE);
        storageSlotRepository.save(from);
        to.setOccupiedByConsignmentId(req.getConsignmentId());
        to.setStatus(StorageSlot.SlotStatus.OCCUPIED);
        storageSlotRepository.save(to);
        StockMovement saved = stockMovementRepository.save(StockMovement.builder()
                .warehouseId(warehouseId).consignmentId(req.getConsignmentId())
                .fromSlotId(from.getSlotId()).fromSlotCode(from.getSlotCode())
                .toSlotId(to.getSlotId()).toSlotCode(to.getSlotCode())
                .quantityKg(req.getQuantityKg()).reason(req.getReason())
                .movedBy(req.getMovedBy()).movedAt(LocalDateTime.now()).build());
        notifier.notify("Stock movement: consignment #" + req.getConsignmentId() + " from " + from.getSlotCode()
                + " -> " + to.getSlotCode() + " (" + req.getQuantityKg() + " kg)",
                "WAREHOUSE", saved.getMovementId(), null);
        return toMovementResponse(saved);
    }

    @Override
    public List<StockMovementResponse> getStockMovements(Long warehouseId) {
        warehouseRepository.findById(warehouseId)
                .orElseThrow(() -> new ResourceNotFoundException("Warehouse", "id", warehouseId));
        return stockMovementRepository.findByWarehouseIdOrderByMovedAtDesc(warehouseId).stream()
                .map(this::toMovementResponse).collect(Collectors.toList());
    }

    private StockMovementResponse toMovementResponse(StockMovement m) {
        StockMovementResponse r = new StockMovementResponse();
        r.setMovementId(m.getMovementId());
        r.setWarehouseId(m.getWarehouseId());
        r.setConsignmentId(m.getConsignmentId());
        r.setFromSlotId(m.getFromSlotId());
        r.setFromSlotCode(m.getFromSlotCode());
        r.setToSlotId(m.getToSlotId());
        r.setToSlotCode(m.getToSlotCode());
        r.setQuantityKg(m.getQuantityKg());
        r.setReason(m.getReason());
        r.setMovedBy(m.getMovedBy());
        r.setMovedAt(m.getMovedAt());
        return r;
    }
}
