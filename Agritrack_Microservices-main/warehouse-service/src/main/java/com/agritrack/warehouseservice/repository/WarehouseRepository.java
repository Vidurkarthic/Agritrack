package com.agritrack.warehouseservice.repository;
import com.agritrack.warehouseservice.entity.Warehouse;
import org.springframework.data.jpa.repository.JpaRepository;
public interface WarehouseRepository extends JpaRepository<Warehouse, Long> {}
