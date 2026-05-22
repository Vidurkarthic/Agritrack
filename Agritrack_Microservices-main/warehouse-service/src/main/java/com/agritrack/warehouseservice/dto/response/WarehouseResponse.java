package com.agritrack.warehouseservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class WarehouseResponse {

    private Long warehouseId;
    private String name;
    private String location;
    private Double capacityTon;
    private String status;
    private int totalSlots;
    private int occupiedSlots;
}