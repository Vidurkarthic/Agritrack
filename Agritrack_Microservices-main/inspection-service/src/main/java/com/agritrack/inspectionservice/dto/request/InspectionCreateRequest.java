package com.agritrack.inspectionservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class InspectionCreateRequest {

    private Long consignmentId;
    private Long inspectorId;
    private String conditionRating;
    private String findings;
}