package com.agritrack.transportservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
public class LoadAssignmentCreateRequest {

    private List<Long> consignmentIds;
    private Double totalWeightKg;
}