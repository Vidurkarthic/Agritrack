package com.agritrack.transportservice.service;
import com.agritrack.transportservice.dto.request.*;
import com.agritrack.transportservice.dto.response.*;
import java.util.List;
public interface RouteService {
    RoutePlanResponse createRoute(RoutePlanCreateRequest request);
    RoutePlanResponse updateRoute(Long id, RoutePlanUpdateRequest request);
    RoutePlanResponse getRouteById(Long id);
    List<RoutePlanResponse> getAllRoutes();
    LoadAssignmentResponse createLoadAssignment(Long routeId, LoadAssignmentCreateRequest request);
    LoadAssignmentResponse updateLoadAssignment(Long id, LoadAssignmentUpdateRequest request);
    List<LoadAssignmentResponse> getLoadAssignmentsByRoute(Long routeId);
    List<RouteConflictResponse> detectConflicts();
}
