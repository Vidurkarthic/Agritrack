import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import {
  WarehouseCreateRequest, WarehouseUpdateRequest, WarehouseResponse,
  StorageSlotCreateRequest, StorageSlotUpdateRequest, SlotAssignRequest, StorageSlotResponse,
  ConditionLogRequest, ConditionLogResponse,
  StockMovementCreateRequest, StockMovementResponse
} from '../models/warehouse.model';

@Injectable({ providedIn: 'root' })
export class WarehouseService {
  private http = inject(HttpClient);
  private base = environment.apiBaseUrl + '/warehouses';

  // Warehouses
  create(body: WarehouseCreateRequest): Observable<WarehouseResponse> {
    return this.http.post<ApiResponse<WarehouseResponse>>(`${this.base}/create`, body).pipe(map(r => r.data));
  }
  update(id: number, body: WarehouseUpdateRequest): Observable<WarehouseResponse> {
    return this.http.put<ApiResponse<WarehouseResponse>>(`${this.base}/${id}/update`, body).pipe(map(r => r.data));
  }
  list(): Observable<WarehouseResponse[]> {
    return this.http.get<ApiResponse<WarehouseResponse[]>>(`${this.base}/list`).pipe(map(r => r.data));
  }
  get(id: number): Observable<WarehouseResponse> {
    return this.http.get<ApiResponse<WarehouseResponse>>(`${this.base}/${id}`).pipe(map(r => r.data));
  }

  // Slots
  createSlot(warehouseId: number, body: StorageSlotCreateRequest): Observable<StorageSlotResponse> {
    return this.http.post<ApiResponse<StorageSlotResponse>>(`${this.base}/${warehouseId}/slots/create`, body).pipe(map(r => r.data));
  }
  updateSlot(slotId: number, body: StorageSlotUpdateRequest): Observable<StorageSlotResponse> {
    return this.http.put<ApiResponse<StorageSlotResponse>>(`${this.base}/slots/${slotId}/update`, body).pipe(map(r => r.data));
  }
  listSlots(warehouseId: number): Observable<StorageSlotResponse[]> {
    return this.http.get<ApiResponse<StorageSlotResponse[]>>(`${this.base}/${warehouseId}/slots/list`).pipe(map(r => r.data));
  }
  assignSlot(slotId: number, body: SlotAssignRequest): Observable<StorageSlotResponse> {
    return this.http.put<ApiResponse<StorageSlotResponse>>(`${this.base}/slots/${slotId}/assign`, body).pipe(map(r => r.data));
  }

  // Condition logs
  logCondition(slotId: number, body: ConditionLogRequest): Observable<ConditionLogResponse> {
    return this.http.post<ApiResponse<ConditionLogResponse>>(`${this.base}/slots/${slotId}/conditions/log`, body).pipe(map(r => r.data));
  }
  listConditions(slotId: number): Observable<ConditionLogResponse[]> {
    return this.http.get<ApiResponse<ConditionLogResponse[]>>(`${this.base}/slots/${slotId}/conditions/list`).pipe(map(r => r.data));
  }

  // Stock movements
  createMovement(warehouseId: number, body: StockMovementCreateRequest): Observable<StockMovementResponse> {
    return this.http.post<ApiResponse<StockMovementResponse>>(`${this.base}/${warehouseId}/stock-movements/create`, body).pipe(map(r => r.data));
  }
  listMovements(warehouseId: number): Observable<StockMovementResponse[]> {
    return this.http.get<ApiResponse<StockMovementResponse[]>>(`${this.base}/${warehouseId}/stock-movements/list`).pipe(map(r => r.data));
  }
}
