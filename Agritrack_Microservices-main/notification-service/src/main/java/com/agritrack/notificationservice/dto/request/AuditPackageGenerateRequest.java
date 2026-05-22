package com.agritrack.notificationservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
public class AuditPackageGenerateRequest {

    private LocalDate periodStart;
    private LocalDate periodEnd;
}