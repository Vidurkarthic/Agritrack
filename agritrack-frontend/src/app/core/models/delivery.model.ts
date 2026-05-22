// ---- Delivery Manifest ----
export interface DeliveryManifestCreateRequest {
  routeId: number;
  consignmentIds: number[];
}

export interface DeliveryManifestStatusRequest {
  status: string; // PENDING, IN_TRANSIT, DELIVERED, FAILED
}

export interface DeliveryManifestResponse {
  manifestId: number;
  routeId: number;
  vehicleRegNumber: string;
  consignmentIds: number[];
  createdBy: string;
  createdAt: string;
  status: string;
}

// ---- Proof of Receipt ----
export interface ProofOfReceiptRequest {
  buyerId: number;
  receivedBy: string;
  podType: 'PHOTO' | 'SIGNATURE';
  podUri: string;
}

export interface ProofOfReceiptResponse {
  receiptId: number;
  manifestId: number;
  buyerId: number;
  buyerName: string;
  receivedAt: string;
  receivedBy: string;
  podUri: string;
  podType: string;
  status: string;
}

// ---- Delivery Confirm (Buyer) ----
export interface DeliveryConfirmRequest {
  confirmedBy: string;
  confirmationNotes: string;
}

// ---- Trip Log ----
export interface TripLogRequest {
  routeId: number;
  driverId: number;
  departedAt: string;  // ISO LocalDateTime
  arrivedAt: string;
  distanceKm: number;
  notes: string;
}

export interface TripLogResponse {
  tripId: number;
  routeId: number;
  driverId: number;
  driverName: string;
  departedAt: string;
  arrivedAt: string;
  distanceKm: number;
  notes: string;
}
