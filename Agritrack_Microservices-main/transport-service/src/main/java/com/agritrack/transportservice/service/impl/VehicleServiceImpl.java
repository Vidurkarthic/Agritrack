package com.agritrack.transportservice.service.impl;
import com.agritrack.transportservice.dto.request.*;
import com.agritrack.transportservice.dto.response.*;
import com.agritrack.transportservice.entity.Vehicle;
import com.agritrack.transportservice.exception.*;
import com.agritrack.transportservice.mapper.VehicleMapper;
import com.agritrack.transportservice.repository.VehicleRepository;
import com.agritrack.transportservice.service.VehicleService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;
@Service @RequiredArgsConstructor
public class VehicleServiceImpl implements VehicleService {
    private final VehicleRepository vehicleRepository;
    private final VehicleMapper vehicleMapper;
    @Override public VehicleResponse createVehicle(VehicleCreateRequest req) {
        if (vehicleRepository.existsByRegNumber(req.getRegNumber())) throw new DuplicateResourceException("Vehicle", "regNumber", req.getRegNumber());
        return vehicleMapper.toResponse(vehicleRepository.save(vehicleMapper.toEntity(req))); }
    @Override public VehicleResponse updateVehicle(Long id, VehicleUpdateRequest req) {
        Vehicle v = vehicleRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Vehicle", "id", id));
        if (req.getRegNumber() != null) v.setRegNumber(req.getRegNumber()); if (req.getType() != null) v.setType(req.getType());
        if (req.getCapacityKg() != null) v.setCapacityKg(req.getCapacityKg());
        if (req.getStatus() != null) v.setStatus(Vehicle.VehicleStatus.valueOf(req.getStatus()));
        return vehicleMapper.toResponse(vehicleRepository.save(v)); }
    @Override public List<VehicleResponse> getAllVehicles() {
        return vehicleRepository.findAll().stream().map(vehicleMapper::toResponse).collect(Collectors.toList()); }
    @Override public VehicleResponse updateVehicleStatus(Long id, VehicleStatusRequest req) {
        Vehicle v = vehicleRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Vehicle", "id", id));
        v.setStatus(Vehicle.VehicleStatus.valueOf(req.getStatus()));
        return vehicleMapper.toResponse(vehicleRepository.save(v)); }
}
