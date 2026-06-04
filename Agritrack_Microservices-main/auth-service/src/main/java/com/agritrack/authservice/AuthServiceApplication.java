package com.agritrack.authservice;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.agritrack.authservice.entity.User;
import com.agritrack.authservice.repository.UserRepository;

@SpringBootApplication
@EnableFeignClients
public class AuthServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(AuthServiceApplication.class, args);
    }







    
    @Bean
    CommandLineRunner init(UserRepository userRepo, PasswordEncoder passwordEncoder) {
        return args -> {
            if (!userRepo.existsByEmail("superadmin@demo.com")) {
                User superAdmin = new User();
                superAdmin.setName("Super Admin");
                superAdmin.setEmail("superadmin@demo.com");
                superAdmin.setPassword(passwordEncoder.encode("superadmin123"));
                superAdmin.setRole(User.Role.ADMIN);
                superAdmin.setStatus(User.Status.ACTIVE);
                superAdmin.setPhone("9999999999");
                userRepo.save(superAdmin);
                System.out
                        .println("Default Super Admin created — email: superadmin@demo.com / password: superadmin123");
            } else {
                System.out.println("Super Admin already exists, skipping.");
            }
        };
    }

}
