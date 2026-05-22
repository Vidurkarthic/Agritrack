package com.agritrack.transportservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
public class LoadAssignmentResponse {

    private Long assignmentId;
    private Long routeId;
    private List<Long> consignmentIds;
    private Double totalWeightKg;
    private String status;
}