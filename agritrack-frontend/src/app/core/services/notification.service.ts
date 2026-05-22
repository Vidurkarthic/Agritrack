import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import {
  NotificationCreateRequest, NotificationResponse,
  TaskCreateRequest, TaskStatusRequest, TaskResponse,
  KPICreateRequest, KPIResponse,
  ReportGenerateRequest, ReportResponse,
  AuditPackageGenerateRequest, AuditPackageResponse,
  SpoilageRateResponse, DeliveryTimelinessResponse,
  WarehouseUtilizationResponse, ColdChainComplianceResponse
} from '../models/notification.model';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private http = inject(HttpClient);
  private base = environment.apiBaseUrl;

  // Notifications
  createNotification(body: NotificationCreateRequest): Observable<NotificationResponse> {
    return this.http.post<ApiResponse<NotificationResponse>>(`${this.base}/notifications/create`, body).pipe(map(r => r.data));
  }
  listNotifications(): Observable<NotificationResponse[]> {
    return this.http.get<ApiResponse<NotificationResponse[]>>(`${this.base}/notifications/list`).pipe(map(r => r.data));
  }
  getNotification(id: number): Observable<NotificationResponse> {
    return this.http.get<ApiResponse<NotificationResponse>>(`${this.base}/notifications/${id}`).pipe(map(r => r.data));
  }
  markRead(id: number): Observable<NotificationResponse> {
    return this.http.put<ApiResponse<NotificationResponse>>(`${this.base}/notifications/${id}/mark-read`, {}).pipe(map(r => r.data));
  }

  // Tasks
  createTask(body: TaskCreateRequest): Observable<TaskResponse> {
    return this.http.post<ApiResponse<TaskResponse>>(`${this.base}/tasks/create`, body).pipe(map(r => r.data));
  }
  listTasks(): Observable<TaskResponse[]> {
    return this.http.get<ApiResponse<TaskResponse[]>>(`${this.base}/tasks/list`).pipe(map(r => r.data));
  }
  updateTaskStatus(id: number, body: TaskStatusRequest): Observable<TaskResponse> {
    return this.http.put<ApiResponse<TaskResponse>>(`${this.base}/tasks/${id}/status`, body).pipe(map(r => r.data));
  }
  deleteTask(id: number): Observable<void> {
    return this.http.delete<ApiResponse<void>>(`${this.base}/tasks/${id}/delete`).pipe(map(() => void 0));
  }

  // KPIs
  createKPI(body: KPICreateRequest): Observable<KPIResponse> {
    return this.http.post<ApiResponse<KPIResponse>>(`${this.base}/kpis/create`, body).pipe(map(r => r.data));
  }
  listKPIs(): Observable<KPIResponse[]> {
    return this.http.get<ApiResponse<KPIResponse[]>>(`${this.base}/kpis/list`).pipe(map(r => r.data));
  }

  // Reports
  generateReport(body: ReportGenerateRequest): Observable<ReportResponse> {
    return this.http.post<ApiResponse<ReportResponse>>(`${this.base}/reports/generate`, body).pipe(map(r => r.data));
  }
  listReports(): Observable<ReportResponse[]> {
    return this.http.get<ApiResponse<ReportResponse[]>>(`${this.base}/reports/list`).pipe(map(r => r.data));
  }
  getReport(id: number): Observable<ReportResponse> {
    return this.http.get<ApiResponse<ReportResponse>>(`${this.base}/reports/${id}`).pipe(map(r => r.data));
  }

  // Audit Packages
  generateAuditPackage(body: AuditPackageGenerateRequest): Observable<AuditPackageResponse> {
    return this.http.post<ApiResponse<AuditPackageResponse>>(`${this.base}/audit-packages/generate`, body).pipe(map(r => r.data));
  }
  listAuditPackages(): Observable<AuditPackageResponse[]> {
    return this.http.get<ApiResponse<AuditPackageResponse[]>>(`${this.base}/audit-packages/list`).pipe(map(r => r.data));
  }

  // Analytics
  spoilageRates(): Observable<SpoilageRateResponse[]> {
    return this.http.get<ApiResponse<SpoilageRateResponse[]>>(`${this.base}/analytics/spoilage-rates`).pipe(map(r => r.data));
  }
  deliveryTimeliness(): Observable<DeliveryTimelinessResponse> {
    return this.http.get<ApiResponse<DeliveryTimelinessResponse>>(`${this.base}/analytics/delivery-timeliness`).pipe(map(r => r.data));
  }
  warehouseUtilization(): Observable<WarehouseUtilizationResponse[]> {
    return this.http.get<ApiResponse<WarehouseUtilizationResponse[]>>(`${this.base}/analytics/warehouse-utilization`).pipe(map(r => r.data));
  }
  coldChainCompliance(): Observable<ColdChainComplianceResponse[]> {
    return this.http.get<ApiResponse<ColdChainComplianceResponse[]>>(`${this.base}/analytics/cold-chain-compliance`).pipe(map(r => r.data));
  }
}
