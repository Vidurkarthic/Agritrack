package com.agritrack.deliveryservice.service;
import com.agritrack.deliveryservice.dto.request.*;
import com.agritrack.deliveryservice.dto.response.*;
import java.util.List;
public interface DeliveryService {
    DeliveryManifestResponse createManifest(DeliveryManifestCreateRequest request);
    DeliveryManifestResponse getManifestById(Long id);
    List<DeliveryManifestResponse> getAllManifests();
    DeliveryManifestResponse updateManifestStatus(Long id, DeliveryManifestStatusRequest request);
    ProofOfReceiptResponse createProofOfReceipt(Long manifestId, ProofOfReceiptRequest request);
    ProofOfReceiptResponse getProofOfReceiptById(Long id);
    DeliveryManifestResponse confirmDelivery(Long manifestId, DeliveryConfirmRequest request);
    TripLogResponse logTrip(TripLogRequest request);
    List<TripLogResponse> getAllTrips();
}
