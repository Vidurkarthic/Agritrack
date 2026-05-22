package com.agritrack.transportservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class RouteConflictResponse {

    private Long routeId;
    private Long vehicleId;
    private String vehicleRegNumber;
    private LocalDateTime startAt;
    private LocalDateTime endAt;
    private Long conflictingRouteId;
    private String conflictReason;
}