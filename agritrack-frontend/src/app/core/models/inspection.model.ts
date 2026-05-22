// ---- Inspection ----
export interface InspectionCreateRequest {
  consignmentId: number;
  inspectorId: number;
  conditionRating: string; // EXCELLENT, GOOD, FAIR, POOR
  findings: string;
}

export interface InspectionUpdateRequest {
  conditionRating?: string;
  findings?: string;
  status?: string;
}

export interface InspectionResponse {
  inspectionId: number;
  consignmentId: number;
  produceType: string;
  inspectorId: number;
  inspectorName: string;
  performedAt: string;
  conditionRating: string;
  findings: string;
  photoUri: string;
  status: string;
}

// ---- Spoilage ----
export interface SpoilageCreateRequest {
  consignmentId: number;
  quantityKg: number;
  reason: string;
  inspectorId: number;
}

export interface SpoilageRecordResponse {
  spoilageId: number;
  consignmentId: number;
  produceType: string;
  recordedAt: string;
  quantityKg: number;
  reason: string;
  inspectorId: number;
  inspectorName: string;
}

// ---- Compliance Certificate ----
export interface ComplianceCertificateCreateRequest {
  consignmentId: number;
  issuedBy: string;
  fileUri: string;
}

export interface ComplianceCertificateResponse {
  certId: number;
  consignmentId: number;
  produceType: string;
  issuedBy: string;
  issuedAt: string;
  fileUri: string;
  status: string;
}
