package com.agritrack.farmerservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class IntakeReceiptResponse {

    private Long receiptId;
    private Long consignmentId;
    private String receivedBy;
    private LocalDateTime receivedAt;
    private String notes;
    private String fileUri;
}