import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import {
  DeliveryManifestCreateRequest, DeliveryManifestStatusRequest, DeliveryManifestResponse,
  ProofOfReceiptRequest, ProofOfReceiptResponse,
  DeliveryConfirmRequest, TripLogRequest, TripLogResponse
} from '../models/delivery.model';

@Injectable({ providedIn: 'root' })
export class DeliveryService {
  private http = inject(HttpClient);
  private base = environment.apiBaseUrl + '/delivery';

  // Manifests
  createManifest(body: DeliveryManifestCreateRequest): Observable<DeliveryManifestResponse> {
    return this.http.post<ApiResponse<DeliveryManifestResponse>>(`${this.base}/manifests/create`, body).pipe(map(r => r.data));
  }
  getManifest(id: number): Observable<DeliveryManifestResponse> {
    return this.http.get<ApiResponse<DeliveryManifestResponse>>(`${this.base}/manifests/${id}`).pipe(map(r => r.data));
  }
  listManifests(): Observable<DeliveryManifestResponse[]> {
    return this.http.get<ApiResponse<DeliveryManifestResponse[]>>(`${this.base}/manifests/list`).pipe(map(r => r.data));
  }
  updateManifestStatus(id: number, body: DeliveryManifestStatusRequest): Observable<DeliveryManifestResponse> {
    return this.http.put<ApiResponse<DeliveryManifestResponse>>(`${this.base}/manifests/${id}/status`, body).pipe(map(r => r.data));
  }
  confirmDelivery(id: number, body: DeliveryConfirmRequest): Observable<DeliveryManifestResponse> {
    return this.http.put<ApiResponse<DeliveryManifestResponse>>(`${this.base}/manifests/${id}/confirm`, body).pipe(map(r => r.data));
  }

  // POR
  createProofOfReceipt(manifestId: number, body: ProofOfReceiptRequest): Observable<ProofOfReceiptResponse> {
    return this.http.post<ApiResponse<ProofOfReceiptResponse>>(`${this.base}/manifests/${manifestId}/proof-of-receipt`, body).pipe(map(r => r.data));
  }
  getProofOfReceipt(id: number): Observable<ProofOfReceiptResponse> {
    return this.http.get<ApiResponse<ProofOfReceiptResponse>>(`${this.base}/proof-of-receipt/${id}`).pipe(map(r => r.data));
  }

  // Trips
  logTrip(body: TripLogRequest): Observable<TripLogResponse> {
    return this.http.post<ApiResponse<TripLogResponse>>(`${this.base}/trips/log`, body).pipe(map(r => r.data));
  }
  listTrips(): Observable<TripLogResponse[]> {
    return this.http.get<ApiResponse<TripLogResponse[]>>(`${this.base}/trips/list`).pipe(map(r => r.data));
  }
}
