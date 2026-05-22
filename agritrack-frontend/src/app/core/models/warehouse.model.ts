// ---- Warehouse ----
export interface WarehouseCreateRequest {
  name: string;
  location: string;
  capacityTon: number;
}

export interface WarehouseUpdateRequest {
  name?: string;
  location?: string;
  capacityTon?: number;
  status?: string;
}

export interface WarehouseResponse {
  warehouseId: number;
  name: string;
  location: string;
  capacityTon: number;
  status: string;
  totalSlots: number;
  occupiedSlots: number;
}

// ---- Storage Slot ----
export interface StorageSlotCreateRequest {
  slotCode: string;
  capacityKg: number;
}

export interface StorageSlotUpdateRequest {
  slotCode?: string;
  capacityKg?: number;
  status?: string;
}

export interface SlotAssignRequest {
  consignmentId: number;
}

export interface StorageSlotResponse {
  slotId: number;
  warehouseId: number;
  warehouseName: string;
  slotCode: string;
  capacityKg: number;
  occupiedByConsignmentId: number | null;
  status: string; // EMPTY, OCCUPIED, MAINTENANCE
}

// ---- Condition Log ----
export interface ConditionLogRequest {
  temperatureC: number;
  humidityPct: number;
  recordedBy: string;
  status?: string;
}

export interface ConditionLogResponse {
  logId: number;
  slotId: number;
  slotCode: string;
  recordedAt: string;
  temperatureC: number;
  humidityPct: number;
  recordedBy: string;
  status: string;
}

// ---- Stock Movement ----
export interface StockMovementCreateRequest {
  consignmentId: number;
  fromSlotId?: number | null;
  toSlotId?: number | null;
  quantityKg: number;
  reason: string;
  movedBy: string;
}

export interface StockMovementResponse {
  movementId: number;
  warehouseId: number;
  consignmentId: number;
  fromSlotId: number | null;
  fromSlotCode: string | null;
  toSlotId: number | null;
  toSlotCode: string | null;
  quantityKg: number;
  reason: string;
  movedBy: string;
  movedAt: string;
}
