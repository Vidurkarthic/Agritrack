package com.agritrack.farmerservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class ConsignmentResponse {

    private Long consignmentId;
    private Long farmerId;
    private String farmerName;
    private String produceType;
    private Double quantityKg;
    private LocalDate harvestDate;
    private String status;
    private LocalDateTime createdAt;
}