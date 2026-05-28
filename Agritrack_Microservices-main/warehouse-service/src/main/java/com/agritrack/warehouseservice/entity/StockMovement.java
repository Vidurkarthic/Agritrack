package com.agritrack.warehouseservice.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "stock_movements")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StockMovement {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long movementId;
    @Column(nullable = false)
    private Long warehouseId;
    @Column(nullable = false)
    private Long consignmentId;
    private Long fromSlotId;
    private String fromSlotCode;
    private Long toSlotId;
    private String toSlotCode;
    @Column(nullable = false)
    private Double quantityKg;
    private String reason;
    private String movedBy;
    @Column(nullable = false)
    private LocalDateTime movedAt;
}
