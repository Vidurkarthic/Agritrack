package com.agritrack.notificationservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class ReportGenerateRequest {

    private String scope; // SPOILAGE, DELIVERY, WAREHOUSE
    private String parametersJson;
    private String startDate;
    private String endDate;
}