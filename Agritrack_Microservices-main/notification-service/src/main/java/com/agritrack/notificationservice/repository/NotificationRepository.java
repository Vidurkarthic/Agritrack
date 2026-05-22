package com.agritrack.notificationservice.repository;
import com.agritrack.notificationservice.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
public interface NotificationRepository extends JpaRepository<Notification, Long> {}
