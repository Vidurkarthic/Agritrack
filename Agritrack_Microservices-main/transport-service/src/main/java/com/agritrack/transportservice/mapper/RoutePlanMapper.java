package com.agritrack.transportservice.mapper;

import com.agritrack.transportservice.dto.request.RoutePlanCreateRequest;
import com.agritrack.transportservice.dto.response.RoutePlanResponse;
import com.agritrack.transportservice.entity.RoutePlan;
import com.agritrack.transportservice.entity.Vehicle;
import org.springframework.stereotype.Component;

@Component
public class RoutePlanMapper {
    public RoutePlan toEntity(RoutePlanCreateRequest req, Vehicle vehicle) {
        RoutePlan r = new RoutePlan();
        r.setVehicle(vehicle);
        r.setDispatcherId(req.getDispatcherId());
        r.setStartAt(req.getStartAt());
        r.setEndAt(req.getEndAt());
        r.setStopsJson(req.getStopsJson());
        r.setStatus(RoutePlan.RouteStatus.PLANNED);
        return r;
    }

    public RoutePlanResponse toResponse(RoutePlan r, String dispatcherName) {
        RoutePlanResponse res = new RoutePlanResponse();
        res.setRouteId(r.getRouteId());
        res.setVehicleId(r.getVehicle().getVehicleId());
        res.setVehicleRegNumber(r.getVehicle().getRegNumber());
        res.setDispatcherId(r.getDispatcherId());
        res.setDispatcherName(dispatcherName);
        res.setStartAt(r.getStartAt());
        res.setEndAt(r.getEndAt());
        res.setStopsJson(r.getStopsJson());
        res.setStatus(r.getStatus().name());
        return res;
    }
}
