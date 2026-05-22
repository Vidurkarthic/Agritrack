package com.agritrack.warehouseservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class WarehouseUpdateRequest {

    private String name;
    private String location;
    private Double capacityTon;
    private String status;
}