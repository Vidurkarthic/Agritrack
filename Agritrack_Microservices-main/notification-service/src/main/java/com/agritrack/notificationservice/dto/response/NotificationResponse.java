package com.agritrack.notificationservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class NotificationResponse {

    private Long notificationId;
    private Long userId;
    private String userName;
    private Long entityId;
    private String message;
    private String category;
    private String status;
    private LocalDateTime createdAt;
}