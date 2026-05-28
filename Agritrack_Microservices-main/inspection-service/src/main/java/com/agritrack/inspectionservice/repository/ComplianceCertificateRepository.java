package com.agritrack.inspectionservice.repository;

import com.agritrack.inspectionservice.entity.ComplianceCertificate;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ComplianceCertificateRepository extends JpaRepository<ComplianceCertificate, Long> {
}
