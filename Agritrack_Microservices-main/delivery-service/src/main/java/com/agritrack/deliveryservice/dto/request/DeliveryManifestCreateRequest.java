package com.agritrack.deliveryservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
public class DeliveryManifestCreateRequest {

    private Long routeId;
    private List<Long> consignmentIds;
}