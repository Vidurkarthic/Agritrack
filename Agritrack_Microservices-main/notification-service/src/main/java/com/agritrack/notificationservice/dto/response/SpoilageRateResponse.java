package com.agritrack.notificationservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class SpoilageRateResponse {

    private String produceType;
    private Double totalQuantityKg;
    private Double spoiledQuantityKg;
    private Double spoilageRatePercent;
    private String period;
}