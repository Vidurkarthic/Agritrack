package com.agritrack.deliveryservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class TripLogRequest {

    private Long routeId;
    private Long driverId;
    private LocalDateTime departedAt;
    private LocalDateTime arrivedAt;
    private Double distanceKm;
    private String notes;
}