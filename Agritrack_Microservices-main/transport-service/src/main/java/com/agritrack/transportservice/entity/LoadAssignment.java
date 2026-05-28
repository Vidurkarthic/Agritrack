package com.agritrack.transportservice.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "load_assignments")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LoadAssignment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long assignmentId;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "route_id", nullable = false)
    private RoutePlan routePlan;
    @Column(columnDefinition = "JSON", nullable = false)
    private String consignmentIdsJson;
    @Column(nullable = false)
    private Double totalWeightKg;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private AssignmentStatus status;

    public enum AssignmentStatus {
        ASSIGNED, LOADED, IN_TRANSIT, DELIVERED, CANCELLED
    }
}
