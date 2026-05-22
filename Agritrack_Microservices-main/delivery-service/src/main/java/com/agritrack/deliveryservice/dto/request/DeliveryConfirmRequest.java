package com.agritrack.deliveryservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class DeliveryConfirmRequest {

    private String confirmedBy;
    private String confirmationNotes;
}