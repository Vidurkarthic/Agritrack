package com.agritrack.notificationservice.repository;
import com.agritrack.notificationservice.entity.Report;
import org.springframework.data.jpa.repository.JpaRepository;
public interface ReportRepository extends JpaRepository<Report, Long> {}
