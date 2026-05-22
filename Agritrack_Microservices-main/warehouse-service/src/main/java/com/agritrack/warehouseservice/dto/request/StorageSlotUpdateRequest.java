package com.agritrack.warehouseservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class StorageSlotUpdateRequest {

    private String slotCode;
    private Double capacityKg;
    private String status;
}