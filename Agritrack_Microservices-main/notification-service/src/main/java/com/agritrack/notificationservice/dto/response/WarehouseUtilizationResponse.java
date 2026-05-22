package com.agritrack.notificationservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class WarehouseUtilizationResponse {

    private Long warehouseId;
    private String warehouseName;
    private int totalSlots;
    private int occupiedSlots;
    private int availableSlots;
    private Double utilizationPercent;
}