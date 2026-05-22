import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import {
  VehicleCreateRequest, VehicleUpdateRequest, VehicleStatusRequest, VehicleResponse,
  RoutePlanCreateRequest, RoutePlanUpdateRequest, RoutePlanResponse,
  LoadAssignmentCreateRequest, LoadAssignmentUpdateRequest, LoadAssignmentResponse,
  RouteConflictResponse
} from '../models/transport.model';

@Injectable({ providedIn: 'root' })
export class TransportService {
  private http = inject(HttpClient);
  private vehiclesBase = environment.apiBaseUrl + '/vehicles';
  private routesBase = environment.apiBaseUrl + '/routes';

  // Vehicles
  createVehicle(body: VehicleCreateRequest): Observable<VehicleResponse> {
    return this.http.post<ApiResponse<VehicleResponse>>(`${this.vehiclesBase}/create`, body).pipe(map(r => r.data));
  }
  updateVehicle(id: number, body: VehicleUpdateRequest): Observable<VehicleResponse> {
    return this.http.put<ApiResponse<VehicleResponse>>(`${this.vehiclesBase}/${id}/update`, body).pipe(map(r => r.data));
  }
  listVehicles(): Observable<VehicleResponse[]> {
    return this.http.get<ApiResponse<VehicleResponse[]>>(`${this.vehiclesBase}/list`).pipe(map(r => r.data));
  }
  updateVehicleStatus(id: number, body: VehicleStatusRequest): Observable<VehicleResponse> {
    return this.http.put<ApiResponse<VehicleResponse>>(`${this.vehiclesBase}/${id}/status`, body).pipe(map(r => r.data));
  }

  // Routes
  createRoute(body: RoutePlanCreateRequest): Observable<RoutePlanResponse> {
    return this.http.post<ApiResponse<RoutePlanResponse>>(`${this.routesBase}/create`, body).pipe(map(r => r.data));
  }
  updateRoute(id: number, body: RoutePlanUpdateRequest): Observable<RoutePlanResponse> {
    return this.http.put<ApiResponse<RoutePlanResponse>>(`${this.routesBase}/${id}/update`, body).pipe(map(r => r.data));
  }
  getRoute(id: number): Observable<RoutePlanResponse> {
    return this.http.get<ApiResponse<RoutePlanResponse>>(`${this.routesBase}/${id}`).pipe(map(r => r.data));
  }
  listRoutes(): Observable<RoutePlanResponse[]> {
    return this.http.get<ApiResponse<RoutePlanResponse[]>>(`${this.routesBase}/list`).pipe(map(r => r.data));
  }

  // Load Assignments
  createLoadAssignment(routeId: number, body: LoadAssignmentCreateRequest): Observable<LoadAssignmentResponse> {
    return this.http.post<ApiResponse<LoadAssignmentResponse>>(`${this.routesBase}/${routeId}/load-assignments/create`, body).pipe(map(r => r.data));
  }
  updateLoadAssignment(id: number, body: LoadAssignmentUpdateRequest): Observable<LoadAssignmentResponse> {
    return this.http.put<ApiResponse<LoadAssignmentResponse>>(`${this.routesBase}/load-assignments/${id}/update`, body).pipe(map(r => r.data));
  }
  listLoadAssignmentsByRoute(routeId: number): Observable<LoadAssignmentResponse[]> {
    return this.http.get<ApiResponse<LoadAssignmentResponse[]>>(`${this.routesBase}/${routeId}/load-assignments/list`).pipe(map(r => r.data));
  }

  // Conflicts
  listConflicts(): Observable<RouteConflictResponse[]> {
    return this.http.get<ApiResponse<RouteConflictResponse[]>>(`${this.routesBase}/conflicts`).pipe(map(r => r.data));
  }
}
