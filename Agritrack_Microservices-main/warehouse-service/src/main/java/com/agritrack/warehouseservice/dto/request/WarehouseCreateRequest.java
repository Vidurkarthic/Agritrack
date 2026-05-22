package com.agritrack.warehouseservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class WarehouseCreateRequest {

    private String name;
    private String location;
    private Double capacityTon;
}