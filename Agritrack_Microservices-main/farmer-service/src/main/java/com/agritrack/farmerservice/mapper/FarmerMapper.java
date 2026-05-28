package com.agritrack.farmerservice.mapper;

import com.agritrack.farmerservice.dto.request.FarmerRegisterRequest;
import com.agritrack.farmerservice.dto.response.FarmerResponse;
import com.agritrack.farmerservice.entity.Farmer;
import org.springframework.stereotype.Component;

@Component
public class FarmerMapper {
    public Farmer toEntity(FarmerRegisterRequest request) {
        Farmer f = new Farmer();
        f.setName(request.getName());
        f.setContactInfo(request.getContactInfo());
        f.setFarmLocation(request.getFarmLocation());
        f.setStatus(Farmer.Status.ACTIVE);
        return f;
    }

    public FarmerResponse toResponse(Farmer f) {
        FarmerResponse r = new FarmerResponse();
        r.setFarmerId(f.getFarmerId());
        r.setName(f.getName());
        r.setContactInfo(f.getContactInfo());
        r.setFarmLocation(f.getFarmLocation());
        r.setStatus(f.getStatus().name());
        return r;
    }
}
