package com.agritrack.notificationservice.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "kpis")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class KPI {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long kpiId;
    @Column(nullable = false)
    private String name;
    @Column(columnDefinition = "TEXT")
    private String definition;
    private Double target;
    private Double currentValue;
    @Column(nullable = false)
    private String reportingPeriod;
}
