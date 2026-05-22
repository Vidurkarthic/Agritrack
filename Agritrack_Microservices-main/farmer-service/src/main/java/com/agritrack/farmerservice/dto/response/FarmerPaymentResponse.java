package com.agritrack.farmerservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class FarmerPaymentResponse {

    private Long consignmentId;
    private String produceType;
    private Double quantityKg;
    private String consignmentStatus;
    private String paymentStatus;
    private Double amountPaid;
    private LocalDateTime paidAt;
}