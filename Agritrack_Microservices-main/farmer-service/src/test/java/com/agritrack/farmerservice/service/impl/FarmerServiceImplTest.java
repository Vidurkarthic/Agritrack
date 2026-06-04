package com.agritrack.farmerservice.service.impl;

import com.agritrack.farmerservice.dto.request.FarmerRegisterRequest;
import com.agritrack.farmerservice.dto.response.FarmerPaymentResponse;
import com.agritrack.farmerservice.dto.response.FarmerResponse;
import com.agritrack.farmerservice.entity.Consignment;
import com.agritrack.farmerservice.entity.Farmer;
import com.agritrack.farmerservice.exception.ResourceNotFoundException;
import com.agritrack.farmerservice.mapper.FarmerMapper;
import com.agritrack.farmerservice.repository.ConsignmentRepository;
import com.agritrack.farmerservice.repository.FarmerRepository;
import com.agritrack.farmerservice.security.JwtTokenProvider;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class FarmerServiceImplTest {

    @Mock
    private FarmerRepository farmerRepository;

    @Mock
    private ConsignmentRepository consignmentRepository;

    @Mock
    private FarmerMapper farmerMapper;

    @Mock
    private JwtTokenProvider jwtTokenProvider;

    @InjectMocks
    private FarmerServiceImpl service;

    private Farmer farmer;
    private FarmerResponse farmerResponse;

    @BeforeEach
    void setUp() {
        farmer = Farmer.builder()
                .farmerId(1L)
                .name("Ravi")
                .contactInfo("ravi@example.com")
                .farmLocation("Tamil Nadu")
                .status(Farmer.Status.ACTIVE)
                .build();

        farmerResponse = new FarmerResponse();
        farmerResponse.setFarmerId(1L);
        farmerResponse.setName("Ravi");
        farmerResponse.setContactInfo("ravi@example.com");
        farmerResponse.setFarmLocation("Tamil Nadu");
        farmerResponse.setStatus("ACTIVE");
    }

    @Test
    void registerFarmer_returnsSavedFarmerResponse() {
        FarmerRegisterRequest request = new FarmerRegisterRequest();
        request.setName("Ravi");

        when(farmerMapper.toEntity(any(FarmerRegisterRequest.class))).thenReturn(farmer);
        when(farmerRepository.save(any(Farmer.class))).thenReturn(farmer);
        when(farmerMapper.toResponse(any(Farmer.class))).thenReturn(farmerResponse);

        FarmerResponse result = service.registerFarmer(request);

        assertNotNull(result);
        assertEquals("Ravi", result.getName());
        verify(farmerRepository).save(any(Farmer.class));
    }

    @Test
    void getCurrentFarmer_throwsWhenEmailNotFound() {
        when(jwtTokenProvider.getCurrentUserEmail()).thenReturn("missing@example.com");
        when(farmerRepository.findByContactInfo("missing@example.com")).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> service.getCurrentFarmer());
    }

    @Test
    void getFarmerPayments_returnsListWithPendingStatus() {
        Consignment consignment = new Consignment();
        consignment.setConsignmentId(10L);
        consignment.setProduceType("Wheat");
        consignment.setQuantityKg(100.0);
        consignment.setStatus(Consignment.ConsignmentStatus.REGISTERED);

        when(farmerRepository.findById(1L)).thenReturn(Optional.of(farmer));
        when(consignmentRepository.findByFarmer(farmer)).thenReturn(Collections.singletonList(consignment));

        List<FarmerPaymentResponse> payments = service.getFarmerPayments(1L);

        assertEquals(1, payments.size());
        assertEquals("PENDING", payments.get(0).getPaymentStatus());
        assertEquals(0.0, payments.get(0).getAmountPaid());
    }
}
