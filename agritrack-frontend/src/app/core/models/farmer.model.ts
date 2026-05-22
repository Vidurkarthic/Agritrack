export interface FarmerRegisterRequest {
  name: string;
  contactInfo: string;
  farmLocation: string;
}

export interface FarmerUpdateRequest {
  name: string;
  contactInfo: string;
  farmLocation: string;
}

export interface FarmerResponse {
  farmerId: number;
  name: string;
  contactInfo: string;
  farmLocation: string;
  status: string;
}

export interface FarmerPaymentResponse {
  consignmentId: number;
  produceType: string;
  quantityKg: number;
  consignmentStatus: string;
  paymentStatus: string;
  amountPaid: number;
  paidAt: string;
}
