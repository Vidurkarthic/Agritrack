package com.agritrack.warehouseservice.entity;

import jakarta.persistence.*;
import lombok.*;
import java.util.List;

@Entity
@Table(name = "storage_slots")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StorageSlot {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long slotId;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "warehouse_id", nullable = false)
    private Warehouse warehouse;
    @Column(nullable = false, unique = true)
    private String slotCode;
    @Column(nullable = false)
    private Double capacityKg;
    private Long occupiedByConsignmentId;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private SlotStatus status;
    @OneToMany(mappedBy = "storageSlot", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<ConditionLog> conditionLogs;

    public enum SlotStatus {
        AVAILABLE, OCCUPIED, MAINTENANCE, OUT_OF_SERVICE
    }
}
