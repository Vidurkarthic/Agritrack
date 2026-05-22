# AgriTrack Microservices Architecture

## Overview
This project converts the AgriTrack monolithic Spring Boot application into a microservices architecture using **Spring Cloud 2024.0.0** + **Spring Boot 3.4.1**.

## Architecture

```
                    ┌──────────────────┐
                    │   Config Server   │  :8888
                    │  (Centralized)    │
                    └────────┬─────────┘
                             │
                    ┌────────┴─────────┐
                    │ Service Registry  │  :8761
                    │   (Eureka)        │
                    └────────┬─────────┘
                             │
                    ┌────────┴─────────┐
                    │   API Gateway     │  :9191  ← Single Entry Point
                    │ (Spring Cloud GW) │
                    └────────┬─────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │         │          │          │          │
   ┌────┴───┐ ┌──┴────┐ ┌───┴──┐ ┌────┴──┐ ┌────┴────┐
   │  Auth  │ │Farmer │ │Ware- │ │Trans- │ │Delivery │ ...
   │:8081   │ │:8082  │ │house │ │port   │ │:8085    │
   └────────┘ └───────┘ │:8083 │ │:8084  │ └─────────┘
                        └──────┘ └───────┘
```

## Services

| Service | Port | Database | Entities |
|---------|------|----------|----------|
| config-server | 8888 | — | — |
| service-registry | 8761 | — | — |
| api-gateway | 9191 | — | — |
| auth-service | 8081 | agritrack_auth | User, AuditLog |
| farmer-service | 8082 | agritrack_farmer | Farmer, Consignment, IntakeReceipt |
| warehouse-service | 8083 | agritrack_warehouse | Warehouse, StorageSlot, ConditionLog |
| transport-service | 8084 | agritrack_transport | Vehicle, RoutePlan, LoadAssignment |
| delivery-service | 8085 | agritrack_delivery | DeliveryManifest, ProofOfReceipt |
| inspection-service | 8086 | agritrack_inspection | Inspection, SpoilageRecord, ComplianceCertificate |
| notification-service | 8087 | agritrack_notification | Notification, Task, KPI, Report, AuditPackage |

## Key Technologies
- **Service Registry**: Netflix Eureka
- **API Gateway**: Spring Cloud Gateway (with JWT validation filter)
- **Inter-Service Communication**: OpenFeign
- **Centralized Config**: Spring Cloud Config Server (native profile, Git-ready)
- **Security**: JWT-based (shared secret across services)

## Inter-Service Communication (OpenFeign)

Services communicate via Feign clients. JWT tokens are automatically forwarded via `FeignClientInterceptor`.

**Example Feign calls:**
- `warehouse-service` → `farmer-service` (to verify/update consignment status)
- `transport-service` → `auth-service` (to get dispatcher name)
- `delivery-service` → `transport-service` (to get route info)
- `delivery-service` → `auth-service` (to get buyer info)
- `inspection-service` → `farmer-service` (to update consignment to SPOILED)
- `notification-service` → `auth-service` (to get user names)

## Setup

### 1. Create MySQL Databases
```sql
CREATE DATABASE agritrack_auth;
CREATE DATABASE agritrack_farmer;
CREATE DATABASE agritrack_warehouse;
CREATE DATABASE agritrack_transport;
CREATE DATABASE agritrack_delivery;
CREATE DATABASE agritrack_inspection;
CREATE DATABASE agritrack_notification;
```

### 2. Start Services (in order)
```bash
# 1. Service Registry (must start first)
cd service-registry && mvn spring-boot:run

# 2. Config Server
cd config-server && mvn spring-boot:run

# 3. API Gateway
cd api-gateway && mvn spring-boot:run

# 4. Business Services (any order)
cd auth-service && mvn spring-boot:run
cd farmer-service && mvn spring-boot:run
cd warehouse-service && mvn spring-boot:run
cd transport-service && mvn spring-boot:run
cd delivery-service && mvn spring-boot:run
cd inspection-service && mvn spring-boot:run
cd notification-service && mvn spring-boot:run
```

### 3. Access
- **API Gateway**: http://localhost:9191
- **Eureka Dashboard**: http://localhost:8761
- All API calls go through the gateway at port 8080

## API Endpoints (all through Gateway :9191)

All original endpoints are preserved with the same paths:

- `POST /auth/register`, `POST /auth/login`, `GET /auth/me`, etc.
- `POST /farmers/register`, `GET /farmers/me`, etc.
- `POST /consignments/create`, `GET /consignments/list`, etc.
- `POST /warehouses/create`, `GET /warehouses/list`, etc.
- `POST /vehicles/create`, `POST /routes/create`, etc.
- `POST /delivery/manifests/create`, etc.
- `POST /inspections/create`, `POST /spoilage/create`, etc.
- `POST /notifications/create`, `POST /tasks/create`, etc.
- `GET /analytics/spoilage-rates`, etc.

## Config Server → Git Repo Migration

Currently using `native` profile (configs in classpath). To switch to Git:

1. Create a Git repo with files like `auth-service.yml`, `farmer-service.yml`, etc.
2. In `config-server/src/main/resources/application.yml`:
   - Change `spring.profiles.active` from `native` to `git`
   - Uncomment the `git.uri` section and set your repo URL
