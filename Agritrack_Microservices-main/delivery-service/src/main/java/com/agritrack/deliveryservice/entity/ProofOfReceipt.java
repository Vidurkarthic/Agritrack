package com.agritrack.deliveryservice.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "proof_of_receipts")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProofOfReceipt {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long receiptId;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "manifest_id", nullable = false)
    private DeliveryManifest deliveryManifest;
    @Column(nullable = false)
    private Long buyerId;
    @Column(nullable = false)
    private LocalDateTime receivedAt;
    @Column(nullable = false)
    private String receivedBy;
    private String podUri;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PODType podType;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status;

    public enum PODType {
        PHOTO, SIGNATURE
    }

    public enum Status {
        PENDING, CONFIRMED, DISPUTED
    }
}
