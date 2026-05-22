import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import {
  FarmerRegisterRequest, FarmerUpdateRequest,
  FarmerResponse, FarmerPaymentResponse
} from '../models/farmer.model';

@Injectable({ providedIn: 'root' })
export class FarmerService {
  private http = inject(HttpClient);
  private base = environment.apiBaseUrl + '/farmers';

  register(body: FarmerRegisterRequest): Observable<FarmerResponse> {
    return this.http.post<ApiResponse<FarmerResponse>>(`${this.base}/register`, body).pipe(map(r => r.data));
  }

  me(): Observable<FarmerResponse> {
    return this.http.get<ApiResponse<FarmerResponse>>(`${this.base}/me`).pipe(map(r => r.data));
  }

  update(id: number, body: FarmerUpdateRequest): Observable<FarmerResponse> {
    return this.http.put<ApiResponse<FarmerResponse>>(`${this.base}/${id}/update`, body).pipe(map(r => r.data));
  }

  payments(id: number): Observable<FarmerPaymentResponse[]> {
    return this.http.get<ApiResponse<FarmerPaymentResponse[]>>(`${this.base}/${id}/payments`).pipe(map(r => r.data));
  }
}
