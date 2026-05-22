package com.agritrack.transportservice.controller;
import com.agritrack.transportservice.api.ApiResponse;
import com.agritrack.transportservice.dto.request.*;
import com.agritrack.transportservice.dto.response.*;
import com.agritrack.transportservice.service.RouteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/routes") @RequiredArgsConstructor
public class RouteController {
    private final RouteService routeService;
    @PostMapping("/create") public ResponseEntity<ApiResponse<RoutePlanResponse>> create(@RequestBody RoutePlanCreateRequest req) { return new ResponseEntity<>(new ApiResponse<>(true, "Route created", routeService.createRoute(req)), HttpStatus.CREATED); }
    @PutMapping("/{id}/update") public ResponseEntity<ApiResponse<RoutePlanResponse>> update(@PathVariable Long id, @RequestBody RoutePlanUpdateRequest req) { return ResponseEntity.ok(new ApiResponse<>(true, "Route updated", routeService.updateRoute(id, req))); }
    @GetMapping("/{id}") public ResponseEntity<ApiResponse<RoutePlanResponse>> getById(@PathVariable Long id) { return ResponseEntity.ok(new ApiResponse<>(true, "Route fetched", routeService.getRouteById(id))); }
    @GetMapping("/list") public ResponseEntity<ApiResponse<List<RoutePlanResponse>>> getAll() { return ResponseEntity.ok(new ApiResponse<>(true, "Routes fetched", routeService.getAllRoutes())); }
    @PostMapping("/{id}/load-assignments/create") public ResponseEntity<ApiResponse<LoadAssignmentResponse>> createLoad(@PathVariable Long id, @RequestBody LoadAssignmentCreateRequest req) { return new ResponseEntity<>(new ApiResponse<>(true, "Load assignment created", routeService.createLoadAssignment(id, req)), HttpStatus.CREATED); }
    @PutMapping("/load-assignments/{id}/update") public ResponseEntity<ApiResponse<LoadAssignmentResponse>> updateLoad(@PathVariable Long id, @RequestBody LoadAssignmentUpdateRequest req) { return ResponseEntity.ok(new ApiResponse<>(true, "Load assignment updated", routeService.updateLoadAssignment(id, req))); }
    @GetMapping("/{id}/load-assignments/list") public ResponseEntity<ApiResponse<List<LoadAssignmentResponse>>> listLoads(@PathVariable Long id) { return ResponseEntity.ok(new ApiResponse<>(true, "Load assignments fetched", routeService.getLoadAssignmentsByRoute(id))); }
    @GetMapping("/conflicts") public ResponseEntity<ApiResponse<List<RouteConflictResponse>>> conflicts() { return ResponseEntity.ok(new ApiResponse<>(true, "Conflicts fetched", routeService.detectConflicts())); }
}
