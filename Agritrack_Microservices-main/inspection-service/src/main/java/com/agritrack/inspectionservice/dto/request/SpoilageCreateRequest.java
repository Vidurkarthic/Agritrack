package com.agritrack.inspectionservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class SpoilageCreateRequest {

    private Long consignmentId;
    private Double quantityKg;
    private String reason;
    private Long inspectorId;
}