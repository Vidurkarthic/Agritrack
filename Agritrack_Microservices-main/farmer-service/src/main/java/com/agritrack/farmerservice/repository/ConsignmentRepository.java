package com.agritrack.farmerservice.repository;

import com.agritrack.farmerservice.entity.Consignment;
import com.agritrack.farmerservice.entity.Farmer;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ConsignmentRepository extends JpaRepository<Consignment, Long> {
    List<Consignment> findByFarmer(Farmer farmer);
    List<Consignment> findByStatus(Consignment.ConsignmentStatus status);
}
