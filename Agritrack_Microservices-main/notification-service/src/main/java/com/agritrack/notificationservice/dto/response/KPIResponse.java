package com.agritrack.notificationservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class KPIResponse {

    private Long kpiId;
    private String name;
    private String definition;
    private Double target;
    private Double currentValue;
    private String reportingPeriod;
}