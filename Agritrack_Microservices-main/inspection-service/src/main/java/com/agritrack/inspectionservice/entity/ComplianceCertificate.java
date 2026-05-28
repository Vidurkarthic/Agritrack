package com.agritrack.inspectionservice.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "compliance_certificates")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ComplianceCertificate {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long certId;
    @Column(nullable = false)
    private Long consignmentId;
    @Column(nullable = false)
    private String issuedBy;
    @Column(nullable = false)
    private LocalDateTime issuedAt;
    private String fileUri;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status;

    public enum Status {
        ACTIVE, EXPIRED, REVOKED
    }
}
