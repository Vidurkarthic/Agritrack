package com.agritrack.farmerservice.service.impl;

import com.agritrack.farmerservice.dto.request.*;
import com.agritrack.farmerservice.dto.response.*;
import com.agritrack.farmerservice.entity.*;
import com.agritrack.farmerservice.exception.ResourceNotFoundException;
import com.agritrack.farmerservice.mapper.FarmerMapper;
import com.agritrack.farmerservice.repository.*;
import com.agritrack.farmerservice.security.JwtTokenProvider;
import com.agritrack.farmerservice.service.FarmerService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FarmerServiceImpl implements FarmerService {
    private final FarmerRepository farmerRepository;
    private final ConsignmentRepository consignmentRepository;
    private final FarmerMapper farmerMapper;
    private final JwtTokenProvider jwtTokenProvider;

    @Override
    public FarmerResponse registerFarmer(FarmerRegisterRequest request) {
        return farmerMapper.toResponse(farmerRepository.save(farmerMapper.toEntity(request)));
    }

    @Override
    public FarmerResponse getCurrentFarmer() {
        String email = jwtTokenProvider.getCurrentUserEmail();
        Farmer farmer = farmerRepository.findByContactInfo(email)
                .orElseThrow(() -> new ResourceNotFoundException("Farmer", "email", email));
        return farmerMapper.toResponse(farmer);
    }

    @Override
    public FarmerResponse updateFarmer(Long id, FarmerUpdateRequest request) {
        Farmer f = farmerRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Farmer", "id", id));
        if (request.getName() != null)
            f.setName(request.getName());
        if (request.getContactInfo() != null)
            f.setContactInfo(request.getContactInfo());
        if (request.getFarmLocation() != null)
            f.setFarmLocation(request.getFarmLocation());
        if (request.getStatus() != null)
            f.setStatus(Farmer.Status.valueOf(request.getStatus()));
        return farmerMapper.toResponse(farmerRepository.save(f));
    }

    @Override
    public List<FarmerPaymentResponse> getFarmerPayments(Long farmerId) {
        Farmer f = farmerRepository.findById(farmerId)
                .orElseThrow(() -> new ResourceNotFoundException("Farmer", "id", farmerId));
        return consignmentRepository.findByFarmer(f).stream().map(c -> {
            FarmerPaymentResponse r = new FarmerPaymentResponse();
            r.setConsignmentId(c.getConsignmentId());
            r.setProduceType(c.getProduceType());
            r.setQuantityKg(c.getQuantityKg());
            r.setConsignmentStatus(c.getStatus().name());
            r.setPaymentStatus("PENDING");
            r.setAmountPaid(0.0);
            return r;
        }).collect(Collectors.toList());
    }
}
