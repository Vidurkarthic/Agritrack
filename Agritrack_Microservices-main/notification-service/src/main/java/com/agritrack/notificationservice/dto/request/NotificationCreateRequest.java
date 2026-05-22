package com.agritrack.notificationservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class NotificationCreateRequest {

    private Long userId;
    private Long entityId;
    private String message;
    private String category; // CONSIGNMENT, WAREHOUSE, TRANSPORT, DELIVERY
}