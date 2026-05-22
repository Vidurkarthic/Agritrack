package com.agritrack.inspectionservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class SpoilageRecordResponse {

    private Long spoilageId;
    private Long consignmentId;
    private String produceType;
    private LocalDateTime recordedAt;
    private Double quantityKg;
    private String reason;
    private Long inspectorId;
    private String inspectorName;
}