package com.agritrack.transportservice.service;

import com.agritrack.transportservice.feign.NotificationClient;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.Map;

@Slf4j
@Component
@RequiredArgsConstructor
public class NotificationHelper {
    private final NotificationClient notificationClient;

    public void notify(String message, String category, Long entityId, Long targetUserId) {
        try {
            Map<String, Object> body = new HashMap<>();
            body.put("message", message);
            body.put("category", category);
            if (entityId != null) body.put("entityId", entityId);
            if (targetUserId != null) body.put("targetUserId", targetUserId);
            notificationClient.autoNotify(body);
        } catch (Exception e) {
            log.warn("auto-notify failed: {}", e.getMessage());
        }
    }
}
