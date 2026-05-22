package com.agritrack.warehouseservice.repository;
import com.agritrack.warehouseservice.entity.ConditionLog;
import com.agritrack.warehouseservice.entity.StorageSlot;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface ConditionLogRepository extends JpaRepository<ConditionLog, Long> {
    List<ConditionLog> findByStorageSlot(StorageSlot storageSlot);
}
