package com.agritrack.inspectionservice.repository;

import com.agritrack.inspectionservice.entity.SpoilageRecord;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SpoilageRecordRepository extends JpaRepository<SpoilageRecord, Long> {
}
