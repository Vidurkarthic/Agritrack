package com.agritrack.warehouseservice.entity;

import jakarta.persistence.*;
import lombok.*;
import java.util.List;

@Entity
@Table(name = "warehouses")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Warehouse {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long warehouseId;
    @Column(nullable = false)
    private String name;
    private String location;
    @Column(nullable = false)
    private Double capacityTon;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status;
    @OneToMany(mappedBy = "warehouse", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<StorageSlot> storageSlots;

    public enum Status {
        ACTIVE, INACTIVE, MAINTENANCE
    }
}
