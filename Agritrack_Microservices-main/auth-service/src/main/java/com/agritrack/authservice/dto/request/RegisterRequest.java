package com.agritrack.authservice.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class RegisterRequest {

    private String name;
    private String email;
    private String phone;
    private String password;
    private String role; // FARMER, WAREHOUSE, DISPATCHER, DRIVER, INSPECTOR, BUYER, ADMIN, AUDITOR
}