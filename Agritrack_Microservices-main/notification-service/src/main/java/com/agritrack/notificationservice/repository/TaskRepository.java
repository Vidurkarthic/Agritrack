package com.agritrack.notificationservice.repository;
import com.agritrack.notificationservice.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;
public interface TaskRepository extends JpaRepository<Task, Long> {}
