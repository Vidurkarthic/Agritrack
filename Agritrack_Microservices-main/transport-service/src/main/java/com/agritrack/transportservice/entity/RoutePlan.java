package com.agritrack.transportservice.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "route_plans")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RoutePlan {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long routeId;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "vehicle_id", nullable = false)
    private Vehicle vehicle;
    @Column(nullable = false)
    private Long dispatcherId;
    @Column(nullable = false)
    private LocalDateTime startAt;
    private LocalDateTime endAt;
    @Column(columnDefinition = "JSON")
    private String stopsJson;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RouteStatus status;
    @OneToMany(mappedBy = "routePlan", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<LoadAssignment> loadAssignments;

    public enum RouteStatus {
        PLANNED, IN_PROGRESS, COMPLETED, CANCELLED
    }
}
