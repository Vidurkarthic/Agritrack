package com.agritrack.farmerservice.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "consignments")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Consignment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long consignmentId;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "farmer_id", nullable = false)
    private Farmer farmer;
    @Column(nullable = false)
    private String produceType;
    @Column(nullable = false)
    private Double quantityKg;
    private LocalDate harvestDate;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ConsignmentStatus status;
    @CreationTimestamp
    private LocalDateTime createdAt;
    @OneToMany(mappedBy = "consignment", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<IntakeReceipt> intakeReceipts;

    public enum ConsignmentStatus {
        REGISTERED, RECEIVED, IN_STORAGE, IN_TRANSIT, DELIVERED, SPOILED, CLOSED
    }
}
