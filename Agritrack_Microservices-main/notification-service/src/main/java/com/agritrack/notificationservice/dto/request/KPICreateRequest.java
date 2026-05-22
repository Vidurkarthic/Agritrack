package com.agritrack.notificationservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class KPICreateRequest {

    private String name;
    private String definition;
    private Double target;
    private Double currentValue;
    private String reportingPeriod;
}