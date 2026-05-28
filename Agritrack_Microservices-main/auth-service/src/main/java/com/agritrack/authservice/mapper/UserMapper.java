package com.agritrack.authservice.mapper;

import com.agritrack.authservice.dto.request.RegisterRequest;
import com.agritrack.authservice.dto.response.UserResponse;
import com.agritrack.authservice.dto.response.LoginResponse;
import com.agritrack.authservice.entity.User;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {
    public User toEntity(RegisterRequest request) {
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setRole(User.Role.valueOf(request.getRole()));
        user.setStatus(User.Status.ACTIVE);
        return user;
    }

    public UserResponse toResponse(User user) {
        UserResponse r = new UserResponse();
        r.setUserId(user.getUserId());
        r.setName(user.getName());
        r.setEmail(user.getEmail());
        r.setPhone(user.getPhone());
        r.setRole(user.getRole().name());
        r.setStatus(user.getStatus().name());
        r.setCreatedAt(user.getCreatedAt());
        r.setUpdatedAt(user.getUpdatedAt());
        return r;
    }

    public LoginResponse toLoginResponse(User user, String token) {
        LoginResponse r = new LoginResponse();
        r.setToken(token);
        r.setUserId(user.getUserId());
        r.setName(user.getName());
        r.setEmail(user.getEmail());
        r.setRole(user.getRole().name());
        return r;
    }
}
