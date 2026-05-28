package com.agritrack.inspectionservice.feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@FeignClient(name = "farmer-service")
public interface FarmerServiceClient {
    @GetMapping("/consignments/internal/{id}")
    Map<String, Object> getConsignmentById(@PathVariable("id") Long id);

    @PutMapping("/consignments/{id}/status")
    Map<String, Object> updateConsignmentStatus(@PathVariable("id") Long id, @RequestBody Map<String, String> req);
}
