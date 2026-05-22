package com.agritrack.deliveryservice.feign;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import java.util.Map;
@FeignClient(name = "transport-service")
public interface TransportClient {
    @GetMapping("/routes/{id}")
    Map<String, Object> getRouteById(@PathVariable("id") Long id);
}
