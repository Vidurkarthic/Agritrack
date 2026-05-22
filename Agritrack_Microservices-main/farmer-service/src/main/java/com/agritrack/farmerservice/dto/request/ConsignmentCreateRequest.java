package com.agritrack.farmerservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
public class ConsignmentCreateRequest {

    private Long farmerId;
    private String produceType;
    private Double quantityKg;
    private LocalDate harvestDate;
}