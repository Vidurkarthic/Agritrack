package com.agritrack.transportservice.mapper;

import com.agritrack.transportservice.dto.request.LoadAssignmentCreateRequest;
import com.agritrack.transportservice.dto.response.LoadAssignmentResponse;
import com.agritrack.transportservice.entity.LoadAssignment;
import com.agritrack.transportservice.entity.RoutePlan;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Component;
import java.util.List;

@Component
public class LoadAssignmentMapper {
    private final ObjectMapper objectMapper = new ObjectMapper();

    public LoadAssignment toEntity(LoadAssignmentCreateRequest req, RoutePlan route) {
        LoadAssignment a = new LoadAssignment();
        a.setRoutePlan(route);
        a.setTotalWeightKg(req.getTotalWeightKg());
        a.setStatus(LoadAssignment.AssignmentStatus.ASSIGNED);
        try {
            a.setConsignmentIdsJson(objectMapper.writeValueAsString(req.getConsignmentIds()));
        } catch (JsonProcessingException e) {
            a.setConsignmentIdsJson("[]");
        }
        return a;
    }

    public LoadAssignmentResponse toResponse(LoadAssignment a) {
        LoadAssignmentResponse r = new LoadAssignmentResponse();
        r.setAssignmentId(a.getAssignmentId());
        r.setRouteId(a.getRoutePlan().getRouteId());
        r.setTotalWeightKg(a.getTotalWeightKg());
        r.setStatus(a.getStatus().name());
        try {
            r.setConsignmentIds(objectMapper.readValue(a.getConsignmentIdsJson(), new TypeReference<List<Long>>() {
            }));
        } catch (JsonProcessingException e) {
            r.setConsignmentIds(List.of());
        }
        return r;
    }
}
