import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import {
  InspectionCreateRequest, InspectionResponse,
  SpoilageCreateRequest, SpoilageRecordResponse,
  ComplianceCertificateCreateRequest, ComplianceCertificateResponse
} from '../models/inspection.model';

@Injectable({ providedIn: 'root' })
export class InspectionService {
  private http = inject(HttpClient);
  private base = environment.apiBaseUrl;

  // Inspections
  createInspection(body: InspectionCreateRequest): Observable<InspectionResponse> {
    return this.http.post<ApiResponse<InspectionResponse>>(`${this.base}/inspections/create`, body).pipe(map(r => r.data));
  }
  getInspection(id: number): Observable<InspectionResponse> {
    return this.http.get<ApiResponse<InspectionResponse>>(`${this.base}/inspections/${id}`).pipe(map(r => r.data));
  }
  listInspections(): Observable<InspectionResponse[]> {
    return this.http.get<ApiResponse<InspectionResponse[]>>(`${this.base}/inspections/list`).pipe(map(r => r.data));
  }

  // Spoilage
  createSpoilage(body: SpoilageCreateRequest): Observable<SpoilageRecordResponse> {
    return this.http.post<ApiResponse<SpoilageRecordResponse>>(`${this.base}/spoilage/create`, body).pipe(map(r => r.data));
  }
  listSpoilage(): Observable<SpoilageRecordResponse[]> {
    return this.http.get<ApiResponse<SpoilageRecordResponse[]>>(`${this.base}/spoilage/list`).pipe(map(r => r.data));
  }

  // Compliance Certificates
  createCertificate(body: ComplianceCertificateCreateRequest): Observable<ComplianceCertificateResponse> {
    return this.http.post<ApiResponse<ComplianceCertificateResponse>>(`${this.base}/compliance/certificates/create`, body).pipe(map(r => r.data));
  }
  listCertificates(): Observable<ComplianceCertificateResponse[]> {
    return this.http.get<ApiResponse<ComplianceCertificateResponse[]>>(`${this.base}/compliance/certificates/list`).pipe(map(r => r.data));
  }
  getCertificate(id: number): Observable<ComplianceCertificateResponse> {
    return this.http.get<ApiResponse<ComplianceCertificateResponse>>(`${this.base}/compliance/certificates/${id}`).pipe(map(r => r.data));
  }
}
