package com.agritrack.notificationservice.feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import java.util.Map;

@FeignClient(name = "auth-service")
public interface AuthServiceClient {
    @GetMapping("/auth/users/{id}")
    Map<String, Object> getUserById(@PathVariable("id") Long id);

    @GetMapping("/auth/users/by-email")
    Map<String, Object> getUserByEmail(@RequestParam("email") String email);
}
