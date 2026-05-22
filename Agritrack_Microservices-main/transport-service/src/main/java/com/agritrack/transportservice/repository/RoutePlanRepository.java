package com.agritrack.transportservice.repository;
import com.agritrack.transportservice.entity.RoutePlan;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface RoutePlanRepository extends JpaRepository<RoutePlan, Long> {
    List<RoutePlan> findByStatus(RoutePlan.RouteStatus status);
}
