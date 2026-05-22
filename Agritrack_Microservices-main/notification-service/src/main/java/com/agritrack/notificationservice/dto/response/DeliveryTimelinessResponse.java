package com.agritrack.notificationservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class DeliveryTimelinessResponse {

    private int totalDeliveries;
    private int onTimeDeliveries;
    private int lateDeliveries;
    private Double onTimePercent;
    private Double averageDelayHours;
    private String period;
}
