package com.agritrack.warehouseservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class ConditionLogResponse {

    private Long logId;
    private Long slotId;
    private String slotCode;
    private LocalDateTime recordedAt;
    private Double temperatureC;
    private Double humidityPct;
    private String recordedBy;
    private String status;
}