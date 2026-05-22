package com.agritrack.transportservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class VehicleResponse {

    private Long vehicleId;
    private String regNumber;
    private String type;
    private Double capacityKg;
    private String status;
}