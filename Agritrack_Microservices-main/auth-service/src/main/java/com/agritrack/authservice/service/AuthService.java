package com.agritrack.authservice.service;

import com.agritrack.authservice.dto.request.*;
import com.agritrack.authservice.dto.response.*;
import java.util.List;

public interface AuthService {
    UserResponse register(RegisterRequest request);
    LoginResponse login(LoginRequest request);
    void logout(String token);
    void forgotPassword(ForgotPasswordRequest request);
    void resetPassword(ResetPasswordRequest request);
    UserResponse getCurrentUser();
    UserResponse updateUser(Long id, UpdateUserRequest request);
    List<UserResponse> getAllUsers();
    UserResponse updateUserRole(Long id, UpdateRoleRequest request);
    List<AuditLogResponse> getAuditLogs();
    UserResponse getUserById(Long id);
    UserResponse getUserByEmail(String email);
}
