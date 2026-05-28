package com.agritrack.notificationservice.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;

@Entity
@Table(name = "notifications")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Notification {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long notificationId;
    @Column(nullable = false)
    private Long userId;
    private Long entityId;
    @Column(nullable = false)
    private String message;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private NotificationCategory category;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status;
    @CreationTimestamp
    private LocalDateTime createdAt;

    public enum NotificationCategory {
        CONSIGNMENT, WAREHOUSE, TRANSPORT, DELIVERY
    }

    public enum Status {
        UNREAD, READ, DISMISSED
    }
}
