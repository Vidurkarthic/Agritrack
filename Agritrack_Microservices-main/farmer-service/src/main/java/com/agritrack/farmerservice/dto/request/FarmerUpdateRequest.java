package com.agritrack.farmerservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class FarmerUpdateRequest {

    private String name;
    private String contactInfo;
    private String farmLocation;
    private String status;
}