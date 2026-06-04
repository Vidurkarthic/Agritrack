import { Role } from './role.model';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  tokenType: string;
  userId: number;
  name: string;
  email: string;
  role: Role;
}

export interface RegisterRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: Role;
}

export interface UserResponse {
  userId: number;
  name: string;
  email: string;
  phone: string;
  role: Role;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateUserRequest {
  name: string;
  email: string;
  phone: string;
}

export interface UpdateRoleRequest {
  role: Role;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
}

export interface AuditLogResponse {
  auditId: number;
  userId: number;
  userName: string;
  action: string;
  resourceType: string;
  resourceId: number;
  details: string;
  timestamp: string;
}
