package com.agritrack.warehouseservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class StorageSlotResponse {

    private Long slotId;
    private Long warehouseId;
    private String warehouseName;
    private String slotCode;
    private Double capacityKg;
    private Long occupiedByConsignmentId;
    private String status;
}