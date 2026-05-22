package com.agritrack.farmerservice.repository;

import com.agritrack.farmerservice.entity.Farmer;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface FarmerRepository extends JpaRepository<Farmer, Long> {
    Optional<Farmer> findByContactInfo(String contactInfo);
}
