package com.agritrack.farmerservice.mapper;

import com.agritrack.farmerservice.dto.request.IntakeReceiptRequest;
import com.agritrack.farmerservice.dto.response.IntakeReceiptResponse;
import com.agritrack.farmerservice.entity.Consignment;
import com.agritrack.farmerservice.entity.IntakeReceipt;
import org.springframework.stereotype.Component;
import java.time.LocalDateTime;

@Component
public class IntakeReceiptMapper {
    public IntakeReceipt toEntity(IntakeReceiptRequest req, Consignment c) {
        IntakeReceipt r = new IntakeReceipt();
        r.setConsignment(c);
        r.setReceivedBy(req.getReceivedBy());
        r.setReceivedAt(LocalDateTime.now());
        r.setNotes(req.getNotes());
        return r;
    }

    public IntakeReceiptResponse toResponse(IntakeReceipt r) {
        IntakeReceiptResponse res = new IntakeReceiptResponse();
        res.setReceiptId(r.getReceiptId());
        res.setConsignmentId(r.getConsignment().getConsignmentId());
        res.setReceivedBy(r.getReceivedBy());
        res.setReceivedAt(r.getReceivedAt());
        res.setNotes(r.getNotes());
        res.setFileUri(r.getFileUri());
        return res;
    }
}
