package com.agritrack.authservice.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;

@Entity
@Table(name = "audit_logs")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuditLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long auditId;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    @Column(nullable = false)
    private String action;
    @Column(nullable = false)
    private String resourceType;
    private Long resourceId;
    @Column(columnDefinition = "TEXT")
    private String details;
    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime timestamp;
}
