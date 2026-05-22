export type ConsignmentStatus =
  | 'CREATED'
  | 'IN_TRANSIT'
  | 'AT_WAREHOUSE'
  | 'INSPECTED'
  | 'SPOILED'
  | 'DELIVERED'
  | 'CLOSED';

export const CONSIGNMENT_STATUSES: ConsignmentStatus[] = [
  'CREATED', 'IN_TRANSIT', 'AT_WAREHOUSE', 'INSPECTED', 'SPOILED', 'DELIVERED', 'CLOSED'
];

export interface ConsignmentCreateRequest {
  farmerId: number;
  produceType: string;
  quantityKg: number;
  harvestDate: string; // yyyy-MM-dd
}

export interface ConsignmentUpdateRequest {
  produceType: string;
  quantityKg: number;
  harvestDate: string;
}

export interface ConsignmentStatusRequest {
  status: ConsignmentStatus;
}

export interface ConsignmentCloseRequest {
  finalStatus: string;
  notes: string;
}

export interface ConsignmentResponse {
  consignmentId: number;
  farmerId: number;
  farmerName: string;
  produceType: string;
  quantityKg: number;
  harvestDate: string;
  status: ConsignmentStatus;
  createdAt: string;
}

export interface IntakeReceiptRequest {
  receivedQuantityKg: number;
  receivedBy: number;
  receivedAt: string;
}

export interface IntakeReceiptResponse {
  receiptId: number;
  consignmentId: number;
  receivedQuantityKg: number;
  receivedBy: string;
  receivedAt: string;
}
