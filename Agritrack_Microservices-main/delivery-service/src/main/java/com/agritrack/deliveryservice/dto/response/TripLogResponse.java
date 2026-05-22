package com.agritrack.deliveryservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class TripLogResponse {

    private Long tripId;
    private Long routeId;
    private Long driverId;
    private String driverName;
    private LocalDateTime departedAt;
    private LocalDateTime arrivedAt;
    private Double distanceKm;
    private String notes;
}