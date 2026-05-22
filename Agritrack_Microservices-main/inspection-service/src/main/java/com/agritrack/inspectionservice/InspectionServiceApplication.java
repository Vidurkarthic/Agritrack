package com.agritrack.inspectionservice;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;
@SpringBootApplication @EnableFeignClients
public class InspectionServiceApplication {
    public static void main(String[] args) { SpringApplication.run(InspectionServiceApplication.class, args); }
}
