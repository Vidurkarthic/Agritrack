package com.agritrack.farmerservice.repository;

import com.agritrack.farmerservice.entity.IntakeReceipt;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface IntakeReceiptRepository extends JpaRepository<IntakeReceipt, Long> {
    Optional<IntakeReceipt> findByConsignmentConsignmentId(Long consignmentId);
}
