package com.agritrack.transportservice.repository;
import com.agritrack.transportservice.entity.LoadAssignment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface LoadAssignmentRepository extends JpaRepository<LoadAssignment, Long> {
    // Derived query: finds all assignments whose RoutePlan has the given routeId
    List<LoadAssignment> findByRoutePlan_RouteId(Long routeId);
}
