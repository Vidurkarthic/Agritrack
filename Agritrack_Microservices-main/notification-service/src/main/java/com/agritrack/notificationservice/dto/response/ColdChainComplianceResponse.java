package com.agritrack.notificationservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class ColdChainComplianceResponse {

    private Long warehouseId;
    private String warehouseName;
    private int totalLogs;
    private int compliantLogs;
    private int breachLogs;
    private Double compliancePercent;
    private String period;
}