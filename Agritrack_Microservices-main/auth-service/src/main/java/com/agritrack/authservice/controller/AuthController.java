package com.agritrack.authservice.controller;

import com.agritrack.authservice.api.ApiResponse;
import com.agritrack.authservice.dto.request.*;
import com.agritrack.authservice.dto.response.*;
import com.agritrack.authservice.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/auth") @RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<UserResponse>> register(@RequestBody RegisterRequest request) {
        return new ResponseEntity<>(new ApiResponse<>(true, "User registered successfully", authService.register(request)), HttpStatus.CREATED);
    }
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<LoginResponse>> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(new ApiResponse<>(true, "Login successful", authService.login(request)));
    }
    @PostMapping("/logout")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ApiResponse<Void>> logout(@RequestHeader("Authorization") String bearerToken) {
        authService.logout(bearerToken.substring(7));
        return ResponseEntity.ok(new ApiResponse<>(true, "Logged out successfully"));
    }
    @PostMapping("/forgot-password")
    public ResponseEntity<ApiResponse<Void>> forgotPassword(@RequestBody ForgotPasswordRequest request) {
        authService.forgotPassword(request); return ResponseEntity.ok(new ApiResponse<>(true, "Password reset link sent"));
    }
    @PostMapping("/reset-password")
    public ResponseEntity<ApiResponse<Void>> resetPassword(@RequestBody ResetPasswordRequest request) {
        authService.resetPassword(request); return ResponseEntity.ok(new ApiResponse<>(true, "Password reset successfully"));
    }
    @GetMapping("/me")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ApiResponse<UserResponse>> getCurrentUser() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Current user fetched", authService.getCurrentUser()));
    }
    @PutMapping("/users/{id}/update")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ApiResponse<UserResponse>> updateUser(@PathVariable Long id, @RequestBody UpdateUserRequest request) {
        return ResponseEntity.ok(new ApiResponse<>(true, "User updated", authService.updateUser(id, request)));
    }
    @GetMapping("/users/list")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<UserResponse>>> getAllUsers() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Users fetched", authService.getAllUsers()));
    }
    @PutMapping("/users/{id}/role")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<UserResponse>> updateUserRole(@PathVariable Long id, @RequestBody UpdateRoleRequest request) {
        return ResponseEntity.ok(new ApiResponse<>(true, "User role updated", authService.updateUserRole(id, request)));
    }
    @GetMapping("/audit-logs")
    @PreAuthorize("hasAnyRole('ADMIN','AUDITOR')")
    public ResponseEntity<ApiResponse<List<AuditLogResponse>>> getAuditLogs() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Audit logs fetched", authService.getAuditLogs()));
    }
    // Internal API for other services to get user by ID — any authenticated principal (service-to-service)
    @GetMapping("/users/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<UserResponse> getUserById(@PathVariable Long id) {
        return ResponseEntity.ok(authService.getUserById(id));
    }

    // Internal API for other services to get user by email (used by notification-service to resolve actor email -> userId)
    @GetMapping("/users/by-email")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<UserResponse> getUserByEmail(@RequestParam("email") String email) {
        return ResponseEntity.ok(authService.getUserByEmail(email));
    }
}
