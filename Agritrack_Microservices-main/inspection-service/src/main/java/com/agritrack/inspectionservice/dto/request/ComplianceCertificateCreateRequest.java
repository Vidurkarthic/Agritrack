package com.agritrack.inspectionservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class ComplianceCertificateCreateRequest {

    private Long consignmentId;
    private String issuedBy;
    private String fileUri;
}