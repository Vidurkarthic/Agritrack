package com.agritrack.farmerservice.service;

import com.agritrack.farmerservice.dto.request.*;
import com.agritrack.farmerservice.dto.response.*;
import java.util.List;

public interface ConsignmentService {
    ConsignmentResponse createConsignment(ConsignmentCreateRequest request);
    ConsignmentResponse updateConsignment(Long id, ConsignmentUpdateRequest request);
    ConsignmentResponse getConsignmentById(Long id);
    List<ConsignmentResponse> getAllConsignments();
    ConsignmentResponse updateConsignmentStatus(Long id, ConsignmentStatusRequest request);
    IntakeReceiptResponse createIntakeReceipt(Long consignmentId, IntakeReceiptRequest request);
    IntakeReceiptResponse getIntakeReceipt(Long consignmentId);
    ConsignmentResponse closeConsignment(Long id, ConsignmentCloseRequest request);
}
