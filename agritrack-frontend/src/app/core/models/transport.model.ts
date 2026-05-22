// ---- Vehicle ----
export interface VehicleCreateRequest {
  regNumber: string;
  type: string;
  capacityKg: number;
}

export interface VehicleUpdateRequest {
  regNumber?: string;
  type?: string;
  capacityKg?: number;
  status?: string;
}

export interface VehicleStatusRequest {
  status: string;
}

export interface VehicleResponse {
  vehicleId: number;
  regNumber: string;
  type: string;
  capacityKg: number;
  status: string;
}

// ---- Route Plan ----
export interface RoutePlanCreateRequest {
  vehicleId: number;
  dispatcherId: number;
  startAt: string; // ISO LocalDateTime
  endAt: string;
  stopsJson: string;
}

export interface RoutePlanUpdateRequest {
  vehicleId?: number;
  startAt?: string;
  endAt?: string;
  stopsJson?: string;
  status?: string;
}

export interface RoutePlanResponse {
  routeId: number;
  vehicleId: number;
  vehicleRegNumber: string;
  dispatcherId: number;
  dispatcherName: string;
  startAt: string;
  endAt: string;
  stopsJson: string;
  status: string;
}

// ---- Load Assignment ----
export interface LoadAssignmentCreateRequest {
  consignmentIds: number[];
  totalWeightKg: number;
}

export interface LoadAssignmentUpdateRequest {
  consignmentIds?: number[];
  totalWeightKg?: number;
  status?: string;
}

export interface LoadAssignmentResponse {
  assignmentId: number;
  routeId: number;
  consignmentIds: number[];
  totalWeightKg: number;
  status: string;
}

// ---- Route Conflict ----
export interface RouteConflictResponse {
  routeId: number;
  vehicleId: number;
  vehicleRegNumber: string;
  startAt: string;
  endAt: string;
  conflictingRouteId: number;
  conflictReason: string;
}
