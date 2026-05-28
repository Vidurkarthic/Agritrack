package com.agritrack.transportservice.mapper;

import com.agritrack.transportservice.dto.request.VehicleCreateRequest;
import com.agritrack.transportservice.dto.response.VehicleResponse;
import com.agritrack.transportservice.entity.Vehicle;
import org.springframework.stereotype.Component;

@Component
public class VehicleMapper {
    public Vehicle toEntity(VehicleCreateRequest req) {
        Vehicle v = new Vehicle();
        v.setRegNumber(req.getRegNumber());
        v.setType(req.getType());
        v.setCapacityKg(req.getCapacityKg());
        v.setStatus(Vehicle.VehicleStatus.AVAILABLE);
        return v;
    }

    public VehicleResponse toResponse(Vehicle v) {
        VehicleResponse r = new VehicleResponse();
        r.setVehicleId(v.getVehicleId());
        r.setRegNumber(v.getRegNumber());
        r.setType(v.getType());
        r.setCapacityKg(v.getCapacityKg());
        r.setStatus(v.getStatus().name());
        return r;
    }
}
