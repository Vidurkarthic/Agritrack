package com.agritrack.notificationservice.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "reports")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Report {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long reportId;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ReportScope scope;
    @Column(columnDefinition = "JSON")
    private String parametersJson;
    @Column(columnDefinition = "JSON")
    private String metricsJson;
    @Column(nullable = false)
    private String generatedBy;
    @Column(nullable = false)
    private LocalDateTime generatedAt;
    private String reportUri;

    public enum ReportScope {
        SPOILAGE, DELIVERY, WAREHOUSE
    }
}
