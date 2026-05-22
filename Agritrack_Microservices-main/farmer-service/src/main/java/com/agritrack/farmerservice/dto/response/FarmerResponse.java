package com.agritrack.farmerservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class FarmerResponse {

    private Long farmerId;
    private String name;
    private String contactInfo;
    private String farmLocation;
    private String status;
}