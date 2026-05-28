package com.agritrack.farmerservice.service;

import com.agritrack.farmerservice.feign.NotificationClient;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.Map;

/**
 * Small helper that fires auto-notifications for business events.
 * Failures are swallowed so notification problems never break the caller flow.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class NotificationHelper {
    private final NotificationClient notificationClient;

    public void notify(String message, String category, Long entityId, String targetEmail) {
        try {
            Map<String, Object> body = new HashMap<>();
            body.put("message", message);
            body.put("category", category);
            if (entityId != null) body.put("entityId", entityId);
            if (targetEmail != null && !targetEmail.isBlank()) body.put("targetUserEmail", targetEmail);
            notificationClient.autoNotify(body);
        } catch (Exception e) {
            log.warn("auto-notify failed: {}", e.getMessage());
        }
    }
}
