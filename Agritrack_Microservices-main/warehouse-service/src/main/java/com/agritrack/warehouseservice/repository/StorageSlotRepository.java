package com.agritrack.warehouseservice.repository;
import com.agritrack.warehouseservice.entity.StorageSlot;
import com.agritrack.warehouseservice.entity.Warehouse;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface StorageSlotRepository extends JpaRepository<StorageSlot, Long> {
    List<StorageSlot> findByWarehouse(Warehouse warehouse);
    boolean existsBySlotCode(String slotCode);
    long countByWarehouseWarehouseId(Long warehouseId);
    long countByWarehouseWarehouseIdAndStatus(Long warehouseId, StorageSlot.SlotStatus status);
}
