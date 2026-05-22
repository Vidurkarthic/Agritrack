package com.agritrack.warehouseservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class StockMovementCreateRequest {

    private Long consignmentId;
    private Long fromSlotId;
    private Long toSlotId;
    private Double quantityKg;
    private String reason;
    private String movedBy;
}