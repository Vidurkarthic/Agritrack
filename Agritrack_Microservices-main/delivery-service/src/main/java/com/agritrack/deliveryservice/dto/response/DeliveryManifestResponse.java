package com.agritrack.deliveryservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
public class DeliveryManifestResponse {

    private Long manifestId;
    private Long routeId;
    private String vehicleRegNumber;
    private List<Long> consignmentIds;
    private String createdBy;
    private LocalDateTime createdAt;
    private String status;
}