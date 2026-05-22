package com.agritrack.inspectionservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class ComplianceCertificateResponse {

    private Long certId;
    private Long consignmentId;
    private String produceType;
    private String issuedBy;
    private LocalDateTime issuedAt;
    private String fileUri;
    private String status;
}