package com.agritrack.warehouseservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class ConditionLogRequest {

    private Double temperatureC;
    private Double humidityPct;
    private String recordedBy;
    private String status;
}