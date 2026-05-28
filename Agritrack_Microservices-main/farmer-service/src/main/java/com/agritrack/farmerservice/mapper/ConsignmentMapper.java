package com.agritrack.farmerservice.mapper;

import com.agritrack.farmerservice.dto.request.ConsignmentCreateRequest;
import com.agritrack.farmerservice.dto.response.ConsignmentResponse;
import com.agritrack.farmerservice.entity.Consignment;
import com.agritrack.farmerservice.entity.Farmer;
import org.springframework.stereotype.Component;

@Component
public class ConsignmentMapper {
    public Consignment toEntity(ConsignmentCreateRequest req, Farmer farmer) {
        Consignment c = new Consignment();
        c.setFarmer(farmer);
        c.setProduceType(req.getProduceType());
        c.setQuantityKg(req.getQuantityKg());
        c.setHarvestDate(req.getHarvestDate());
        c.setStatus(Consignment.ConsignmentStatus.REGISTERED);
        return c;
    }

    public ConsignmentResponse toResponse(Consignment c) {
        ConsignmentResponse r = new ConsignmentResponse();
        r.setConsignmentId(c.getConsignmentId());
        r.setFarmerId(c.getFarmer().getFarmerId());
        r.setFarmerName(c.getFarmer().getName());
        r.setProduceType(c.getProduceType());
        r.setQuantityKg(c.getQuantityKg());
        r.setHarvestDate(c.getHarvestDate());
        r.setStatus(c.getStatus().name());
        r.setCreatedAt(c.getCreatedAt());
        return r;
    }
}
