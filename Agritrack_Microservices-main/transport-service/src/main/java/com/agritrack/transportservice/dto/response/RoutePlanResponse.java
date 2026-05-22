package com.agritrack.transportservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class RoutePlanResponse {

    private Long routeId;
    private Long vehicleId;
    private String vehicleRegNumber;
    private Long dispatcherId;
    private String dispatcherName;
    private LocalDateTime startAt;
    private LocalDateTime endAt;
    private String stopsJson;
    private String status;
}