package com.agritrack.farmerservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class FarmerRegisterRequest {

    private String name;
    private String contactInfo;
    private String farmLocation;
}
