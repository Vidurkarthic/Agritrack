package com.agritrack.notificationservice.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "tasks")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Task {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long taskId;
    @Column(nullable = false)
    private Long assignedTo;
    private Long relatedEntityId;
    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;
    private LocalDate dueDate;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TaskStatus status;

    public enum TaskStatus {
        PENDING, IN_PROGRESS, COMPLETED, OVERDUE, CANCELLED
    }
}
