# AgriTrack Frontend

Angular 17 + Bootstrap 5 single-page app for the AgriTrack microservices backend.

## Prerequisites
- Node.js 18.13+ (or 20.x)
- The AgriTrack backend running locally:
  - Service Registry (Eureka): `http://localhost:8761`
  - API Gateway: `http://localhost:9191`
  - All microservices (auth, farmer, warehouse, transport, delivery, inspection, notification)

## Install & Run
```bash
cd agritrack-frontend
npm install
npm start
```
The app opens at `http://localhost:4200`. The dev server proxies `/auth`, `/farmers`, `/consignments`, `/warehouses`, `/vehicles`, `/routes`, `/delivery`, `/inspections`, `/spoilage`, `/compliance`, `/notifications`, `/tasks`, `/kpis`, `/reports`, `/audit-packages`, `/analytics` to the API gateway at `:9191` (see `proxy.conf.json`). This sidesteps CORS during development.

## Roles
After login the user is routed to a role-specific dashboard. Roles must match backend values exactly:
`FARMER`, `WAREHOUSE`, `DISPATCHER`, `DRIVER`, `INSPECTOR`, `BUYER`, `ADMIN`, `AUDITOR`.

## Project Layout
```
src/app/
  core/
    models/          # API DTOs, role enum, response envelope
    services/        # AuthService, TokenService, ...
    guards/          # authGuard, roleGuard
    interceptors/    # authInterceptor (attaches Bearer token, redirects on 401)
  features/
    auth/            # login, register, forgot/reset password
    farmer/          # (Phase 3)
    warehouse/       # (Phase 4)
    ...
  layouts/
    main-layout/     # shared shell with sidebar+navbar
  app.routes.ts      # role-protected lazy routes
  app.config.ts      # standalone Angular providers
```

## Production Build
```bash
npm run build
```
Output goes to `dist/agritrack-frontend`. For production, either:
- Set `apiBaseUrl` in `src/environments/environment.ts` to your gateway URL and add CORS to the backend gateway, **or**
- Serve the built frontend from the same origin as the gateway (e.g. reverse proxy).
