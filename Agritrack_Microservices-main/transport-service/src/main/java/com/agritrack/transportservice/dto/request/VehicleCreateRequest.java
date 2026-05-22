package com.agritrack.transportservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class VehicleCreateRequest {

    private String regNumber;
    private String type;
    private Double capacityKg;
}