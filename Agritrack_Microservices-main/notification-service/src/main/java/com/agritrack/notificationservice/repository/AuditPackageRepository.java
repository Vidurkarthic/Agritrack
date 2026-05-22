package com.agritrack.notificationservice.repository;
import com.agritrack.notificationservice.entity.AuditPackage;
import org.springframework.data.jpa.repository.JpaRepository;
public interface AuditPackageRepository extends JpaRepository<AuditPackage, Long> {}
