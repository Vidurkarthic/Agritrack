import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

const layout = () => import('./layouts/main-layout/main-layout.component').then(m => m.MainLayoutComponent);
const placeholder = () => import('./layouts/main-layout/placeholder.component').then(m => m.PlaceholderComponent);
const notifications = () => import('./features/shared/notifications/notifications.component').then(m => m.NotificationsComponent);

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },

  { path: 'login', loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent) },
  { path: 'forgot-password', loadComponent: () => import('./features/auth/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent) },
  { path: 'reset-password', loadComponent: () => import('./features/auth/reset-password/reset-password.component').then(m => m.ResetPasswordComponent) },

  // FARMER
  {
    path: 'farmer',
    canActivate: [authGuard, roleGuard(['FARMER'])],
    loadComponent: layout,
    children: [
      { path: '',              loadComponent: () => import('./features/farmer/dashboard/farmer-dashboard.component').then(m => m.FarmerDashboardComponent) },
      { path: 'profile',       loadComponent: () => import('./features/farmer/profile/farmer-profile.component').then(m => m.FarmerProfileComponent) },
      { path: 'consignments',  loadComponent: () => import('./features/farmer/consignments/consignments.component').then(m => m.ConsignmentsComponent) },
      { path: 'receipts',      loadComponent: () => import('./features/farmer/receipts/receipts.component').then(m => m.ReceiptsComponent) },
      { path: 'payments',      loadComponent: () => import('./features/farmer/payments/payments.component').then(m => m.PaymentsComponent) },
      { path: 'notifications', loadComponent: notifications }
    ]
  },

  // WAREHOUSE — operator (no warehouse CRUD, admin owns it)
  {
    path: 'warehouse',
    canActivate: [authGuard, roleGuard(['WAREHOUSE'])],
    loadComponent: layout,
    children: [
      { path: '',              loadComponent: () => import('./features/warehouse/dashboard/warehouse-dashboard.component').then(m => m.WarehouseDashboardComponent) },
      { path: 'slots',         loadComponent: () => import('./features/warehouse/slots/slots.component').then(m => m.SlotsComponent) },
      { path: 'conditions',    loadComponent: () => import('./features/warehouse/conditions/conditions.component').then(m => m.ConditionsComponent) },
      { path: 'movements',     loadComponent: () => import('./features/warehouse/movements/movements.component').then(m => m.MovementsComponent) },
      { path: 'notifications', loadComponent: notifications }
    ]
  },

  // DISPATCHER
  {
    path: 'dispatcher',
    canActivate: [authGuard, roleGuard(['DISPATCHER'])],
    loadComponent: layout,
    children: [
      { path: '',              loadComponent: () => import('./features/dispatcher/dashboard/dispatcher-dashboard.component').then(m => m.DispatcherDashboardComponent) },
      { path: 'consignments',  loadComponent: () => import('./features/dispatcher/consignments/consignments.component').then(m => m.DispatcherConsignmentsComponent) },
      { path: 'routes',        loadComponent: () => import('./features/dispatcher/routes/routes.component').then(m => m.RoutesComponent) },
      { path: 'assignments',   loadComponent: () => import('./features/dispatcher/assignments/assignments.component').then(m => m.AssignmentsComponent) },
      { path: 'manifests',     loadComponent: () => import('./features/dispatcher/manifests/manifests.component').then(m => m.DispatcherManifestsComponent) },
      { path: 'conflicts',     loadComponent: () => import('./features/dispatcher/conflicts/conflicts.component').then(m => m.ConflictsComponent) },
      { path: 'notifications', loadComponent: notifications }
    ]
  },

  // DRIVER
  {
    path: 'driver',
    canActivate: [authGuard, roleGuard(['DRIVER'])],
    loadComponent: layout,
    children: [
      { path: '',              loadComponent: () => import('./features/driver/dashboard/driver-dashboard.component').then(m => m.DriverDashboardComponent) },
      { path: 'manifests',     loadComponent: () => import('./features/driver/manifests/manifests.component').then(m => m.ManifestsComponent) },
      { path: 'trips',         loadComponent: () => import('./features/driver/trips/trips.component').then(m => m.TripsComponent) },
      { path: 'notifications', loadComponent: notifications }
    ]
  },

  // INSPECTOR
  {
    path: 'inspector',
    canActivate: [authGuard, roleGuard(['INSPECTOR'])],
    loadComponent: layout,
    children: [
      { path: '',              loadComponent: () => import('./features/inspector/dashboard/inspector-dashboard.component').then(m => m.InspectorDashboardComponent) },
      { path: 'inspections',   loadComponent: () => import('./features/inspector/inspections/inspections.component').then(m => m.InspectionsComponent) },
      { path: 'spoilage',      loadComponent: () => import('./features/inspector/spoilage/spoilage.component').then(m => m.SpoilageComponent) },
      { path: 'certificates',  loadComponent: () => import('./features/inspector/certificates/certificates.component').then(m => m.CertificatesComponent) },
      { path: 'notifications', loadComponent: notifications }
    ]
  },

  // BUYER
  {
    path: 'buyer',
    canActivate: [authGuard, roleGuard(['BUYER'])],
    loadComponent: layout,
    children: [
      { path: '',              loadComponent: () => import('./features/buyer/dashboard/buyer-dashboard.component').then(m => m.BuyerDashboardComponent) },
      { path: 'manifests',     loadComponent: () => import('./features/buyer/manifests/buyer-manifests.component').then(m => m.BuyerManifestsComponent) },
      { path: 'receipts',      loadComponent: () => import('./features/buyer/receipts/buyer-receipts.component').then(m => m.BuyerReceiptsComponent) },
      { path: 'notifications', loadComponent: notifications }
    ]
  },

  // ADMIN — full CRUD on users, warehouses, vehicles, reports, KPIs, audit logs
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard(['ADMIN'])],
    loadComponent: layout,
    children: [
      { path: '',              loadComponent: () => import('./features/admin/dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent) },
      { path: 'users',         loadComponent: () => import('./features/admin/users/users.component').then(m => m.UsersComponent) },
      { path: 'warehouses',    loadComponent: () => import('./features/warehouse/warehouses/warehouses.component').then(m => m.WarehousesComponent) },
      { path: 'vehicles',      loadComponent: () => import('./features/admin/vehicles/vehicles.component').then(m => m.VehiclesComponent) },
      { path: 'reports',       loadComponent: () => import('./features/admin/reports/reports.component').then(m => m.AdminReportsComponent) },
      { path: 'kpis',          loadComponent: () => import('./features/admin/kpis/kpis.component').then(m => m.AdminKpisComponent) },
      { path: 'audit-logs',    loadComponent: () => import('./features/admin/audit-logs/audit-logs.component').then(m => m.AuditLogsComponent) },
      { path: 'notifications', loadComponent: notifications }
    ]
  },

  // AUDITOR
  {
    path: 'auditor',
    canActivate: [authGuard, roleGuard(['AUDITOR'])],
    loadComponent: layout,
    children: [
      { path: '',              loadComponent: () => import('./features/auditor/dashboard/auditor-dashboard.component').then(m => m.AuditorDashboardComponent) },
      { path: 'audit-logs',    loadComponent: () => import('./features/auditor/audit-logs/auditor-audit-logs.component').then(m => m.AuditorAuditLogsComponent) },
      { path: 'packages',      loadComponent: () => import('./features/auditor/packages/packages.component').then(m => m.PackagesComponent) },
      { path: 'certificates',  loadComponent: () => import('./features/auditor/certificates/auditor-certificates.component').then(m => m.AuditorCertificatesComponent) },
      { path: 'reports',       loadComponent: () => import('./features/auditor/reports/auditor-reports.component').then(m => m.AuditorReportsComponent) },
      { path: 'notifications', loadComponent: notifications }
    ]
  },

  { path: '**', redirectTo: 'login' }
];
