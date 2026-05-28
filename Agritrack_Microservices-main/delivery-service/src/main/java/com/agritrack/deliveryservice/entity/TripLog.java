package com.agritrack.deliveryservice.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "trip_logs")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TripLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long tripId;
    @Column(nullable = false)
    private Long routeId;
    @Column(nullable = false)
    private Long driverId;
    @Column(nullable = false)
    private LocalDateTime departedAt;
    @Column(nullable = false)
    private LocalDateTime arrivedAt;
    private Double distanceKm;
    @Column(length = 1000)
    private String notes;
}
