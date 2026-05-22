package com.agritrack.deliveryservice.repository;
import com.agritrack.deliveryservice.entity.TripLog;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface TripLogRepository extends JpaRepository<TripLog, Long> {
    List<TripLog> findAllByOrderByDepartedAtDesc();
}
