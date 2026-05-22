package com.agritrack.warehouseservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class StockMovementResponse {

    private Long movementId;
    private Long warehouseId;
    private Long consignmentId;
    private Long fromSlotId;
    private String fromSlotCode;
    private Long toSlotId;
    private String toSlotCode;
    private Double quantityKg;
    private String reason;
    private String movedBy;
    private LocalDateTime movedAt;
}