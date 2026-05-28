package com.agritrack.farmerservice.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "intake_receipts")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class IntakeReceipt {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long receiptId;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "consignment_id", nullable = false)
    private Consignment consignment;
    @Column(nullable = false)
    private String receivedBy;
    @Column(nullable = false)
    private LocalDateTime receivedAt;
    @Column(columnDefinition = "TEXT")
    private String notes;
    private String fileUri;
}
