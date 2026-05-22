package com.agritrack.transportservice.repository;
import com.agritrack.transportservice.entity.Vehicle;
import org.springframework.data.jpa.repository.JpaRepository;
public interface VehicleRepository extends JpaRepository<Vehicle, Long> {
    boolean existsByRegNumber(String regNumber);
}
