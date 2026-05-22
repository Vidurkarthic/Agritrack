package com.agritrack.inspectionservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class InspectionUpdateRequest {

    private String conditionRating;
    private String findings;
    private String status;
}
