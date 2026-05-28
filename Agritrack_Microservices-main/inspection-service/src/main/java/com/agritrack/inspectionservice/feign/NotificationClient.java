package com.agritrack.inspectionservice.feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import java.util.Map;

@FeignClient(name = "notification-service")
public interface NotificationClient {
    @PostMapping("/notifications/auto")
    Map<String, Object> autoNotify(@RequestBody Map<String, Object> body);
}
