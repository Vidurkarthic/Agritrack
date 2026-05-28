package com.agritrack.transportservice.entity;

import jakarta.persistence.*;
import lombok.*;
import java.util.List;

@Entity
@Table(name = "vehicles")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Vehicle {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long vehicleId;
    @Column(nullable = false, unique = true)
    private String regNumber;
    @Column(nullable = false)
    private String type;
    @Column(nullable = false)
    private Double capacityKg;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private VehicleStatus status;
    @OneToMany(mappedBy = "vehicle", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<RoutePlan> routePlans;

    public enum VehicleStatus {
        AVAILABLE, IN_TRANSIT, MAINTENANCE, RETIRED
    }
}
