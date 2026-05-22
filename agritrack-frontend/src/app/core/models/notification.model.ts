// ---- Notification ----
export type NotificationCategory = 'CONSIGNMENT' | 'WAREHOUSE' | 'TRANSPORT' | 'DELIVERY';

export interface NotificationCreateRequest {
  userId: number;
  entityId: number;
  message: string;
  category: NotificationCategory;
}

export interface NotificationResponse {
  notificationId: number;
  userId: number;
  userName: string;
  entityId: number;
  message: string;
  category: string;
  status: string; // READ | UNREAD
  createdAt: string;
}

// ---- Task ----
export interface TaskCreateRequest {
  assignedTo: number;
  relatedEntityId: number;
  description: string;
  dueDate: string; // yyyy-MM-dd
}

export interface TaskStatusRequest {
  status: string; // PENDING, IN_PROGRESS, COMPLETED
}

export interface TaskResponse {
  taskId: number;
  assignedTo: number;
  assignedToName: string;
  relatedEntityId: number;
  description: string;
  dueDate: string;
  status: string;
}

// ---- KPI ----
export interface KPICreateRequest {
  name: string;
  definition: string;
  target: number;
  currentValue: number;
  reportingPeriod: string;
}

export interface KPIResponse {
  kpiId: number;
  name: string;
  definition: string;
  target: number;
  currentValue: number;
  reportingPeriod: string;
}

// ---- Report ----
export type ReportScope = 'SPOILAGE' | 'DELIVERY' | 'WAREHOUSE';

export interface ReportGenerateRequest {
  scope: ReportScope;
  parametersJson: string;
  startDate?: string;
  endDate?: string;
}

export interface ReportResponse {
  reportId: number;
  scope: string;
  parametersJson: string;
  metricsJson: string;
  generatedBy: string;
  generatedAt: string;
  reportUri?: string;
}

// ---- Audit Package ----
export interface AuditPackageGenerateRequest {
  periodStart: string; // yyyy-MM-dd
  periodEnd: string;
}

export interface AuditPackageResponse {
  packageId: number;
  periodStart: string;
  periodEnd: string;
  contentsJson: string;
  generatedAt: string;
  packageUri?: string;
}

// ---- Analytics ----
export interface SpoilageRateResponse {
  produceType: string;
  totalQuantityKg: number;
  spoiledQuantityKg: number;
  spoilageRatePercent: number;
  period: string;
}

export interface DeliveryTimelinessResponse {
  totalDeliveries: number;
  onTimeDeliveries: number;
  lateDeliveries: number;
  onTimePercent: number;
  averageDelayHours: number;
  period: string;
}

export interface WarehouseUtilizationResponse {
  warehouseId: number;
  warehouseName: string;
  totalSlots: number;
  occupiedSlots: number;
  availableSlots: number;
  utilizationPercent: number;
}

export interface ColdChainComplianceResponse {
  warehouseId: number;
  warehouseName: string;
  totalLogs: number;
  compliantLogs: number;
  breachLogs: number;
  compliancePercent: number;
  period: string;
}
