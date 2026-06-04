package com.agritrack.authservice.service.impl;

import com.agritrack.authservice.dto.request.*;
import com.agritrack.authservice.dto.response.*;
import com.agritrack.authservice.entity.AuditLog;
import com.agritrack.authservice.entity.User;
import com.agritrack.authservice.exception.*;
import com.agritrack.authservice.mapper.*;
import com.agritrack.authservice.repository.*;
import com.agritrack.authservice.security.JwtTokenProvider;
import com.agritrack.authservice.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {
    private final UserRepository userRepository;
    private final AuditLogRepository auditLogRepository;
    private final UserMapper userMapper;
    private final AuditLogMapper auditLogMapper;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    // ---------- Audit helpers ----------

    /**
     * Build and persist one audit-log row. Failures are swallowed so an
     * audit-write hiccup can never break the caller's business flow.
     * The user_id column is NOT NULL — if no actor can be identified, we skip.
     */
    private void recordAudit(User actor, String action, String resourceType,
            Long resourceId, String details) {
        if (actor == null)
            return;
        try {
            AuditLog log = new AuditLog();
            log.setUser(actor);
            log.setAction(action);
            log.setResourceType(resourceType);
            log.setResourceId(resourceId);
            log.setDetails(details);
            auditLogRepository.save(log);
        } catch (Exception ignored) {
            // never fail the caller because of an audit-log write
        }
    }

    /**
     * Resolve the currently authenticated user (the "actor") via the JWT.
     * Returns null for unauthenticated endpoints (login, register, etc.)
     * where the caller must supply the actor explicitly.
     */
    private User resolveCurrentActor() {
        try {
            String email = jwtTokenProvider.getCurrentUserEmail();
            if (email == null || email.isBlank())
                return null;
            return userRepository.findByEmail(email).orElse(null);
        } catch (Exception e) {
            return null;
        }
    }

    // ---------- Business methods ----------

    @Override
    public UserResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail()))
            throw new DuplicateResourceException("User", "email", request.getEmail());
        User user = userMapper.toEntity(request);
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        User saved = userRepository.save(user);
        recordAudit(saved, "REGISTER", "USER", saved.getUserId(),
                "Registered with role " + saved.getRole().name());
        return userMapper.toResponse(saved);
    }

    @Override
    public LoginResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new UnauthorizedException("Invalid email or password"));
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword()))
            throw new UnauthorizedException("Invalid email or password");
        if (user.getStatus() != User.Status.ACTIVE)
            throw new UnauthorizedException("Account is not active");
        String token = jwtTokenProvider.generateToken(user.getEmail(), user.getRole().name());
        recordAudit(user, "LOGIN", "USER", user.getUserId(), null);
        return userMapper.toLoginResponse(user, token);
    }

    @Override
    public void logout(String token) {
        // Capture the actor before invalidating the token.
        try {
            String email = jwtTokenProvider.getEmailFromToken(token);
            if (email != null) {
                userRepository.findByEmail(email).ifPresent(u -> recordAudit(u, "LOGOUT", "USER", u.getUserId(), null));
            }
        } catch (Exception ignored) {
            // best-effort audit; never block logout
        }
        jwtTokenProvider.invalidateToken(token);
    }

    @Override
    public void forgotPassword(ForgotPasswordRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", request.getEmail()));
        jwtTokenProvider.generateResetToken(user.getEmail());
        recordAudit(user, "PASSWORD_RESET_REQUEST", "USER", user.getUserId(), null);
    }

    @Override
    public void resetPassword(ResetPasswordRequest request) {
        if (!request.getNewPassword().equals(request.getConfirmPassword()))
            throw new BadRequestException("Passwords do not match");
        String email = jwtTokenProvider.getEmailFromToken(request.getToken());
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
        recordAudit(user, "PASSWORD_RESET", "USER", user.getUserId(), null);
    }

    @Override
    public UserResponse getCurrentUser() {
        String email = jwtTokenProvider.getCurrentUserEmail();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));
        return userMapper.toResponse(user);
    }

    @Override
    public UserResponse updateUser(Long id, UpdateUserRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id));
        if (request.getName() != null)
            user.setName(request.getName());
        if (request.getEmail() != null)
            user.setEmail(request.getEmail());
        if (request.getPhone() != null)
            user.setPhone(request.getPhone());
        if (request.getStatus() != null)
            user.setStatus(User.Status.valueOf(request.getStatus()));
        User saved = userRepository.save(user);
        User actor = resolveCurrentActor();
        if (actor == null)
            actor = saved; // unlikely (endpoint requires auth) but be safe
        recordAudit(actor, "UPDATE", "USER", saved.getUserId(), "Profile updated");
        return userMapper.toResponse(saved);
    }

    @Override
    public List<UserResponse> getAllUsers() {
        return userRepository.findAll().stream().map(userMapper::toResponse).collect(Collectors.toList());
    }

    @Override
    public UserResponse updateUserRole(Long id, UpdateRoleRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id));
        User.Role oldRole = user.getRole();
        user.setRole(User.Role.valueOf(request.getRole()));
        User saved = userRepository.save(user);
        User actor = resolveCurrentActor();
        if (actor == null)
            actor = saved;
        recordAudit(actor, "ROLE_CHANGE", "USER", saved.getUserId(),
                "role: " + oldRole.name() + " -> " + saved.getRole().name());
        return userMapper.toResponse(saved);
    }

    @Override
    public List<AuditLogResponse> getAuditLogs() {
        return auditLogRepository.findAll().stream().map(auditLogMapper::toResponse).collect(Collectors.toList());
    }

    @Override
    public UserResponse getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id));
        return userMapper.toResponse(user);
    }

    @Override
    public UserResponse getUserByEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));
        return userMapper.toResponse(user);
    }
}
