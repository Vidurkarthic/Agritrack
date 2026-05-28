package com.agritrack.deliveryservice.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "delivery_manifests")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DeliveryManifest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long manifestId;
    @Column(nullable = false)
    private Long routeId;
    @Column(columnDefinition = "JSON", nullable = false)
    private String consignmentIdsJson;
    @Column(nullable = false)
    private String createdBy;
    @CreationTimestamp
    private LocalDateTime createdAt;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ManifestStatus status;
    private String confirmedBy;
    @Column(length = 1000)
    private String confirmationNotes;
    private LocalDateTime confirmedAt;
    @OneToMany(mappedBy = "deliveryManifest", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<ProofOfReceipt> proofsOfReceipt;

    public enum ManifestStatus {
        DRAFT, ISSUED, IN_TRANSIT, DELIVERED, CLOSED
    }
}
