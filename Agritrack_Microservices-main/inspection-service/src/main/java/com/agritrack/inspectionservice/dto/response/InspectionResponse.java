package com.agritrack.inspectionservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class InspectionResponse {

    private Long inspectionId;
    private Long consignmentId;
    private String produceType;
    private Long inspectorId;
    private String inspectorName;
    private LocalDateTime performedAt;
    private String conditionRating;
    private String findings;
    private String photoUri;
    private String status;
}