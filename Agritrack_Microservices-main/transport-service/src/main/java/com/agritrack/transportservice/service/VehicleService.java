package com.agritrack.transportservice.service;
import com.agritrack.transportservice.dto.request.*;
import com.agritrack.transportservice.dto.response.*;
import java.util.List;
public interface VehicleService {
    VehicleResponse createVehicle(VehicleCreateRequest request);
    VehicleResponse updateVehicle(Long id, VehicleUpdateRequest request);
    List<VehicleResponse> getAllVehicles();
    VehicleResponse updateVehicleStatus(Long id, VehicleStatusRequest request);
}
