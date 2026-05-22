package com.agritrack.warehouseservice.repository;
import com.agritrack.warehouseservice.entity.StockMovement;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface StockMovementRepository extends JpaRepository<StockMovement, Long> {
    List<StockMovement> findByWarehouseIdOrderByMovedAtDesc(Long warehouseId);
}
