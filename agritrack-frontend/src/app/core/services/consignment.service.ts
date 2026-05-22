import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import {
  ConsignmentCreateRequest, ConsignmentUpdateRequest, ConsignmentStatusRequest,
  ConsignmentCloseRequest, ConsignmentResponse,
  IntakeReceiptRequest, IntakeReceiptResponse
} from '../models/consignment.model';

@Injectable({ providedIn: 'root' })
export class ConsignmentService {
  private http = inject(HttpClient);
  private base = environment.apiBaseUrl + '/consignments';

  create(body: ConsignmentCreateRequest): Observable<ConsignmentResponse> {
    return this.http.post<ApiResponse<ConsignmentResponse>>(`${this.base}/create`, body).pipe(map(r => r.data));
  }

  update(id: number, body: ConsignmentUpdateRequest): Observable<ConsignmentResponse> {
    return this.http.put<ApiResponse<ConsignmentResponse>>(`${this.base}/${id}/update`, body).pipe(map(r => r.data));
  }

  get(id: number): Observable<ConsignmentResponse> {
    return this.http.get<ApiResponse<ConsignmentResponse>>(`${this.base}/${id}`).pipe(map(r => r.data));
  }

  list(): Observable<ConsignmentResponse[]> {
    return this.http.get<ApiResponse<ConsignmentResponse[]>>(`${this.base}/list`).pipe(map(r => r.data));
  }

  changeStatus(id: number, body: ConsignmentStatusRequest): Observable<ConsignmentResponse> {
    return this.http.put<ApiResponse<ConsignmentResponse>>(`${this.base}/${id}/status`, body).pipe(map(r => r.data));
  }

  createIntakeReceipt(id: number, body: IntakeReceiptRequest): Observable<IntakeReceiptResponse> {
    return this.http.post<ApiResponse<IntakeReceiptResponse>>(`${this.base}/${id}/intake-receipt`, body).pipe(map(r => r.data));
  }

  getIntakeReceipt(id: number): Observable<IntakeReceiptResponse> {
    return this.http.get<ApiResponse<IntakeReceiptResponse>>(`${this.base}/${id}/intake-receipt/download`).pipe(map(r => r.data));
  }

  close(id: number, body: ConsignmentCloseRequest): Observable<ConsignmentResponse> {
    return this.http.put<ApiResponse<ConsignmentResponse>>(`${this.base}/${id}/close`, body).pipe(map(r => r.data));
  }
}
