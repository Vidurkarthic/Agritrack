package com.agritrack.notificationservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class ReportResponse {

    private Long reportId;
    private String scope;
    private String parametersJson;
    private String metricsJson;
    private String generatedBy;
    private LocalDateTime generatedAt;
    private String reportUri;
}