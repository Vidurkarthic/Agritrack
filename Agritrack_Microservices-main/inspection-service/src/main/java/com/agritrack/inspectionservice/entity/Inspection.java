package com.agritrack.inspectionservice.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "inspections")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Inspection {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long inspectionId;
    @Column(nullable = false)
    private Long consignmentId;
    @Column(nullable = false)
    private Long inspectorId;
    @Column(nullable = false)
    private LocalDateTime performedAt;
    @Column(nullable = false)
    private String conditionRating;
    @Column(columnDefinition = "TEXT")
    private String findings;
    private String photoUri;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private InspectionStatus status;

    public enum InspectionStatus {
        SCHEDULED, COMPLETED, FAILED, CANCELLED
    }
}
