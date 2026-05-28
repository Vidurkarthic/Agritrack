package com.agritrack.inspectionservice.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "spoilage_records")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SpoilageRecord {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long spoilageId;
    @Column(nullable = false)
    private Long consignmentId;
    @Column(nullable = false)
    private LocalDateTime recordedAt;
    @Column(nullable = false)
    private Double quantityKg;
    @Column(columnDefinition = "TEXT")
    private String reason;
    private Long inspectorId;
}
