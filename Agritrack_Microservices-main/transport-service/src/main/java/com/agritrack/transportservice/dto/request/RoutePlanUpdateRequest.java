package com.agritrack.transportservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class RoutePlanUpdateRequest {

    private Long vehicleId;
    private LocalDateTime startAt;
    private LocalDateTime endAt;
    private String stopsJson;
    private String status;
}