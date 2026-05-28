package com.agritrack.warehouseservice.feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import java.util.Map;

@FeignClient(name = "farmer-service")
public interface ConsignmentClient {
    @GetMapping("/consignments/internal/{id}")
    Map<String, Object> getConsignmentById(@PathVariable("id") Long id);

    @PutMapping("/consignments/{id}/status")
    Map<String, Object> updateConsignmentStatus(@PathVariable("id") Long id, @RequestBody Map<String, String> request);
}
