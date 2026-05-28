package com.agritrack.farmerservice.service.impl;

import com.agritrack.farmerservice.dto.request.*;
import com.agritrack.farmerservice.dto.response.*;
import com.agritrack.farmerservice.entity.*;
import com.agritrack.farmerservice.exception.*;
import com.agritrack.farmerservice.mapper.*;
import com.agritrack.farmerservice.repository.*;
import com.agritrack.farmerservice.service.ConsignmentService;
import com.agritrack.farmerservice.service.NotificationHelper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ConsignmentServiceImpl implements ConsignmentService {
    private final ConsignmentRepository consignmentRepository;
    private final FarmerRepository farmerRepository;
    private final IntakeReceiptRepository intakeReceiptRepository;
    private final ConsignmentMapper consignmentMapper;
    private final IntakeReceiptMapper intakeReceiptMapper;
    private final NotificationHelper notifier;

    @Override
    public ConsignmentResponse createConsignment(ConsignmentCreateRequest request) {
        Farmer farmer = farmerRepository.findById(request.getFarmerId())
                .orElseThrow(() -> new ResourceNotFoundException("Farmer", "id", request.getFarmerId()));
        Consignment saved = consignmentRepository.save(consignmentMapper.toEntity(request, farmer));
        notifier.notify(
                "New consignment registered: " + saved.getProduceType() + " (" + saved.getQuantityKg() + " kg)",
                "CONSIGNMENT", saved.getConsignmentId(), farmer.getContactInfo());
        return consignmentMapper.toResponse(saved);
    }

    @Override
    public ConsignmentResponse updateConsignment(Long id, ConsignmentUpdateRequest request) {
        Consignment c = consignmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Consignment", "id", id));
        if (request.getProduceType() != null)
            c.setProduceType(request.getProduceType());
        if (request.getQuantityKg() != null)
            c.setQuantityKg(request.getQuantityKg());
        if (request.getHarvestDate() != null)
            c.setHarvestDate(request.getHarvestDate());
        return consignmentMapper.toResponse(consignmentRepository.save(c));
    }

    @Override
    public ConsignmentResponse getConsignmentById(Long id) {
        return consignmentMapper.toResponse(consignmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Consignment", "id", id)));
    }

    @Override
    public List<ConsignmentResponse> getAllConsignments() {
        return consignmentRepository.findAll().stream().map(consignmentMapper::toResponse).collect(Collectors.toList());
    }

    @Override
    public ConsignmentResponse updateConsignmentStatus(Long id, ConsignmentStatusRequest request) {
        Consignment c = consignmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Consignment", "id", id));
        if (c.getStatus() == Consignment.ConsignmentStatus.CLOSED)
            throw new InvalidStatusTransitionException("Consignment", "CLOSED", request.getStatus());
        c.setStatus(Consignment.ConsignmentStatus.valueOf(request.getStatus()));
        Consignment saved = consignmentRepository.save(c);
        notifier.notify(
                "Consignment #" + saved.getConsignmentId() + " status -> " + saved.getStatus().name(),
                "CONSIGNMENT", saved.getConsignmentId(),
                saved.getFarmer() != null ? saved.getFarmer().getContactInfo() : null);
        return consignmentMapper.toResponse(saved);
    }

    @Override
    public IntakeReceiptResponse createIntakeReceipt(Long consignmentId, IntakeReceiptRequest request) {
        Consignment c = consignmentRepository.findById(consignmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Consignment", "id", consignmentId));
        IntakeReceipt receipt = intakeReceiptMapper.toEntity(request, c);
        IntakeReceipt saved = intakeReceiptRepository.save(receipt);
        c.setStatus(Consignment.ConsignmentStatus.RECEIVED);
        consignmentRepository.save(c);
        notifier.notify(
                "Intake receipt issued for consignment #" + c.getConsignmentId(),
                "CONSIGNMENT", c.getConsignmentId(),
                c.getFarmer() != null ? c.getFarmer().getContactInfo() : null);
        return intakeReceiptMapper.toResponse(saved);
    }

    @Override
    public IntakeReceiptResponse getIntakeReceipt(Long consignmentId) {
        return intakeReceiptMapper.toResponse(intakeReceiptRepository.findByConsignmentConsignmentId(consignmentId)
                .orElseThrow(() -> new ResourceNotFoundException("IntakeReceipt", "consignmentId", consignmentId)));
    }

    @Override
    public ConsignmentResponse closeConsignment(Long id, ConsignmentCloseRequest request) {
        Consignment c = consignmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Consignment", "id", id));
        if (c.getStatus() == Consignment.ConsignmentStatus.CLOSED)
            throw new InvalidStatusTransitionException("Consignment", "CLOSED", "CLOSED");
        c.setStatus(Consignment.ConsignmentStatus.CLOSED);
        Consignment saved = consignmentRepository.save(c);
        notifier.notify(
                "Consignment #" + saved.getConsignmentId() + " closed",
                "CONSIGNMENT", saved.getConsignmentId(),
                saved.getFarmer() != null ? saved.getFarmer().getContactInfo() : null);
        return consignmentMapper.toResponse(saved);
    }
}
