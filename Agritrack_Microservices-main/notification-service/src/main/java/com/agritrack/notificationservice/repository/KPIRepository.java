package com.agritrack.notificationservice.repository;
import com.agritrack.notificationservice.entity.KPI;
import org.springframework.data.jpa.repository.JpaRepository;
public interface KPIRepository extends JpaRepository<KPI, Long> {}
