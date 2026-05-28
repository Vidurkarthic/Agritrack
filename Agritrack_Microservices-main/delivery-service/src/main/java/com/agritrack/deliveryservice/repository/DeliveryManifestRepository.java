package com.agritrack.deliveryservice.repository;

import com.agritrack.deliveryservice.entity.DeliveryManifest;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DeliveryManifestRepository extends JpaRepository<DeliveryManifest, Long> {
}
