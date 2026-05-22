package com.agritrack.farmerservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class IntakeReceiptRequest {

    private String receivedBy;
    private String notes;
}