package com.agritrack.inspectionservice.repository;

import com.agritrack.inspectionservice.entity.Inspection;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InspectionRepository extends JpaRepository<Inspection, Long> {
}
