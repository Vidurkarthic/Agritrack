import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import {
  LoginRequest, LoginResponse, RegisterRequest, UserResponse,
  UpdateUserRequest, UpdateRoleRequest, ForgotPasswordRequest,
  ResetPasswordRequest, AuditLogResponse
} from '../models/auth.model';
import { TokenService } from './token.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private tokenService = inject(TokenService);
  private base = environment.apiBaseUrl + '/auth';

  login(body: LoginRequest): Observable<LoginResponse> {
    return this.http.post<ApiResponse<LoginResponse>>(`${this.base}/login`, body).pipe(
      map(res => res.data),
      tap(data => this.tokenService.saveSession(data.token, {
        userId: data.userId, name: data.name, email: data.email, role: data.role
      }))
    );
  }

  register(body: RegisterRequest): Observable<UserResponse> {
    return this.http.post<ApiResponse<UserResponse>>(`${this.base}/register`, body).pipe(map(r => r.data));
  }

  logout(): Observable<void> {
    return this.http.post<ApiResponse<void>>(`${this.base}/logout`, {}).pipe(
      map(() => void 0),
      tap(() => this.tokenService.clear())
    );
  }

  forgotPassword(body: ForgotPasswordRequest): Observable<void> {
    return this.http.post<ApiResponse<void>>(`${this.base}/forgot-password`, body).pipe(map(() => void 0));
  }

  resetPassword(body: ResetPasswordRequest): Observable<void> {
    return this.http.post<ApiResponse<void>>(`${this.base}/reset-password`, body).pipe(map(() => void 0));
  }

  me(): Observable<UserResponse> {
    return this.http.get<ApiResponse<UserResponse>>(`${this.base}/me`).pipe(map(r => r.data));
  }

  updateUser(id: number, body: UpdateUserRequest): Observable<UserResponse> {
    return this.http.put<ApiResponse<UserResponse>>(`${this.base}/users/${id}/update`, body).pipe(map(r => r.data));
  }

  listUsers(): Observable<UserResponse[]> {
    return this.http.get<ApiResponse<UserResponse[]>>(`${this.base}/users/list`).pipe(map(r => r.data));
  }

  getUser(id: number): Observable<UserResponse> {
    return this.http.get<ApiResponse<UserResponse>>(`${this.base}/users/${id}`).pipe(map(r => r.data));
  }

  updateRole(id: number, body: UpdateRoleRequest): Observable<UserResponse> {
    return this.http.put<ApiResponse<UserResponse>>(`${this.base}/users/${id}/role`, body).pipe(map(r => r.data));
  }

  auditLogs(): Observable<AuditLogResponse[]> {
    return this.http.get<ApiResponse<AuditLogResponse[]>>(`${this.base}/audit-logs`).pipe(map(r => r.data));
  }

  // Convenience getters delegating to TokenService
  isLoggedIn(): boolean { return this.tokenService.isLoggedIn(); }
  currentUser() { return this.tokenService.getUser(); }
  currentRole() { return this.tokenService.getRole(); }
  clearSession(): void { this.tokenService.clear(); }
}
