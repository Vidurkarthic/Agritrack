package com.agritrack.deliveryservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class ProofOfReceiptRequest {

    private Long buyerId;
    private String receivedBy;
    private String podType; // PHOTO or SIGNATURE
    private String podUri;
}