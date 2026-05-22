package com.agritrack.notificationservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class AuditPackageResponse {

    private Long packageId;
    private LocalDate periodStart;
    private LocalDate periodEnd;
    private String contentsJson;
    private LocalDateTime generatedAt;
    private String packageUri;
}