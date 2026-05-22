package com.agritrack.deliveryservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class ProofOfReceiptResponse {

    private Long receiptId;
    private Long manifestId;
    private Long buyerId;
    private String buyerName;
    private LocalDateTime receivedAt;
    private String receivedBy;
    private String podUri;
    private String podType;
    private String status;
}
