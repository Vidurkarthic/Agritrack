package com.agritrack.warehouseservice.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "condition_logs")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ConditionLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long logId;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "slot_id", nullable = false)
    private StorageSlot storageSlot;
    @Column(nullable = false)
    private LocalDateTime recordedAt;
    @Column(nullable = false)
    private Double temperatureC;
    @Column(nullable = false)
    private Double humidityPct;
    @Column(nullable = false)
    private String recordedBy;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status;

    public enum Status {
        NORMAL, WARNING, CRITICAL
    }
}
