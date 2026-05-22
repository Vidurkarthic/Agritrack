package com.agritrack.farmerservice.service;

import com.agritrack.farmerservice.dto.request.*;
import com.agritrack.farmerservice.dto.response.*;
import java.util.List;

public interface FarmerService {
    FarmerResponse registerFarmer(FarmerRegisterRequest request);
    FarmerResponse getCurrentFarmer();
    FarmerResponse updateFarmer(Long id, FarmerUpdateRequest request);
    List<FarmerPaymentResponse> getFarmerPayments(Long farmerId);
}
