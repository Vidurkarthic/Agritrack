import {
  NotificationSignalService
} from "./chunk-FCKGAL6L.js";
import {
  ROLE_HOME
} from "./chunk-3CXLAAYJ.js";
import {
  Router,
  RouterOutlet,
  bootstrapApplication,
  provideRouter,
  withComponentInputBinding
} from "./chunk-EZ2KDHHB.js";
import {
  TokenService
} from "./chunk-DZZWG5BW.js";
import {
  HttpResponse,
  catchError,
  inject,
  provideHttpClient,
  provideZoneChangeDetection,
  tap,
  throwError,
  withInterceptors,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵdefineComponent,
  ɵɵelement
} from "./chunk-QYBCP5YR.js";

// src/app/core/guards/auth.guard.ts
var authGuard = () => {
  const router = inject(Router);
  const tokenService = inject(TokenService);
  if (tokenService.isLoggedIn()) {
    return true;
  }
  router.navigate(["/login"]);
  return false;
};

// src/app/core/guards/role.guard.ts
var roleGuard = (allowed) => {
  return () => {
    const router = inject(Router);
    const tokenService = inject(TokenService);
    if (!tokenService.isLoggedIn()) {
      router.navigate(["/login"]);
      return false;
    }
    const role = tokenService.getRole();
    if (role && allowed.includes(role)) {
      return true;
    }
    if (role) {
      router.navigate([ROLE_HOME[role]]);
    } else {
      router.navigate(["/login"]);
    }
    return false;
  };
};

// src/app/app.routes.ts
var layout = () => import("./chunk-L3D53KIJ.js").then((m) => m.MainLayoutComponent);
var notifications = () => import("./chunk-4EMJ2Z7B.js").then((m) => m.NotificationsComponent);
var routes = [
  { path: "", pathMatch: "full", redirectTo: "login" },
  { path: "login", loadComponent: () => import("./chunk-DWWOQ7Q4.js").then((m) => m.LoginComponent) },
  { path: "register", loadComponent: () => import("./chunk-FQKFV2A6.js").then((m) => m.RegisterComponent) },
  { path: "forgot-password", loadComponent: () => import("./chunk-MUCW7EUE.js").then((m) => m.ForgotPasswordComponent) },
  { path: "reset-password", loadComponent: () => import("./chunk-52DGD3T6.js").then((m) => m.ResetPasswordComponent) },
  // FARMER
  {
    path: "farmer",
    canActivate: [authGuard, roleGuard(["FARMER"])],
    loadComponent: layout,
    children: [
      { path: "", loadComponent: () => import("./chunk-VKCICMWN.js").then((m) => m.FarmerDashboardComponent) },
      { path: "profile", loadComponent: () => import("./chunk-LTW4CLYH.js").then((m) => m.FarmerProfileComponent) },
      { path: "consignments", loadComponent: () => import("./chunk-FGMMQUXN.js").then((m) => m.ConsignmentsComponent) },
      { path: "receipts", loadComponent: () => import("./chunk-DK3UY3I5.js").then((m) => m.ReceiptsComponent) },
      { path: "payments", loadComponent: () => import("./chunk-FB46Q4JR.js").then((m) => m.PaymentsComponent) },
      { path: "notifications", loadComponent: notifications }
    ]
  },
  // WAREHOUSE — operator (no warehouse CRUD, admin owns it)
  {
    path: "warehouse",
    canActivate: [authGuard, roleGuard(["WAREHOUSE"])],
    loadComponent: layout,
    children: [
      { path: "", loadComponent: () => import("./chunk-ACMGGPLS.js").then((m) => m.WarehouseDashboardComponent) },
      { path: "slots", loadComponent: () => import("./chunk-MYHYYJTM.js").then((m) => m.SlotsComponent) },
      { path: "conditions", loadComponent: () => import("./chunk-G77BERIK.js").then((m) => m.ConditionsComponent) },
      { path: "movements", loadComponent: () => import("./chunk-XJ7VBAYS.js").then((m) => m.MovementsComponent) },
      { path: "notifications", loadComponent: notifications }
    ]
  },
  // DISPATCHER
  {
    path: "dispatcher",
    canActivate: [authGuard, roleGuard(["DISPATCHER"])],
    loadComponent: layout,
    children: [
      { path: "", loadComponent: () => import("./chunk-P4WKEDKM.js").then((m) => m.DispatcherDashboardComponent) },
      { path: "consignments", loadComponent: () => import("./chunk-HLP5DP4L.js").then((m) => m.DispatcherConsignmentsComponent) },
      { path: "routes", loadComponent: () => import("./chunk-XOUG2G5L.js").then((m) => m.RoutesComponent) },
      { path: "assignments", loadComponent: () => import("./chunk-KVBVJOEX.js").then((m) => m.AssignmentsComponent) },
      { path: "manifests", loadComponent: () => import("./chunk-HCAHZPO7.js").then((m) => m.DispatcherManifestsComponent) },
      { path: "conflicts", loadComponent: () => import("./chunk-MLYFCBSA.js").then((m) => m.ConflictsComponent) },
      { path: "notifications", loadComponent: notifications }
    ]
  },
  // DRIVER
  {
    path: "driver",
    canActivate: [authGuard, roleGuard(["DRIVER"])],
    loadComponent: layout,
    children: [
      { path: "", loadComponent: () => import("./chunk-HIQAZVC3.js").then((m) => m.DriverDashboardComponent) },
      { path: "manifests", loadComponent: () => import("./chunk-MDBJOEDZ.js").then((m) => m.ManifestsComponent) },
      { path: "trips", loadComponent: () => import("./chunk-E4SN6WED.js").then((m) => m.TripsComponent) },
      { path: "notifications", loadComponent: notifications }
    ]
  },
  // INSPECTOR
  {
    path: "inspector",
    canActivate: [authGuard, roleGuard(["INSPECTOR"])],
    loadComponent: layout,
    children: [
      { path: "", loadComponent: () => import("./chunk-XTYB42Q3.js").then((m) => m.InspectorDashboardComponent) },
      { path: "inspections", loadComponent: () => import("./chunk-QFZEY3Y4.js").then((m) => m.InspectionsComponent) },
      { path: "spoilage", loadComponent: () => import("./chunk-CY3FN2LU.js").then((m) => m.SpoilageComponent) },
      { path: "certificates", loadComponent: () => import("./chunk-Z3JCLSCH.js").then((m) => m.CertificatesComponent) },
      { path: "notifications", loadComponent: notifications }
    ]
  },
  // BUYER
  {
    path: "buyer",
    canActivate: [authGuard, roleGuard(["BUYER"])],
    loadComponent: layout,
    children: [
      { path: "", loadComponent: () => import("./chunk-5NM7WWVF.js").then((m) => m.BuyerDashboardComponent) },
      { path: "manifests", loadComponent: () => import("./chunk-RM4WJ6IS.js").then((m) => m.BuyerManifestsComponent) },
      { path: "receipts", loadComponent: () => import("./chunk-G3ALXA2Q.js").then((m) => m.BuyerReceiptsComponent) },
      { path: "notifications", loadComponent: notifications }
    ]
  },
  // ADMIN — full CRUD on users, warehouses, vehicles, reports, KPIs, audit logs
  {
    path: "admin",
    canActivate: [authGuard, roleGuard(["ADMIN"])],
    loadComponent: layout,
    children: [
      { path: "", loadComponent: () => import("./chunk-Q5UZVQYO.js").then((m) => m.AdminDashboardComponent) },
      { path: "users", loadComponent: () => import("./chunk-HWKHFEOI.js").then((m) => m.UsersComponent) },
      { path: "warehouses", loadComponent: () => import("./chunk-XH4WVEXD.js").then((m) => m.WarehousesComponent) },
      { path: "vehicles", loadComponent: () => import("./chunk-GB3O3FXY.js").then((m) => m.VehiclesComponent) },
      { path: "reports", loadComponent: () => import("./chunk-5HNKL5YS.js").then((m) => m.AdminReportsComponent) },
      { path: "kpis", loadComponent: () => import("./chunk-32FLSCZ6.js").then((m) => m.AdminKpisComponent) },
      { path: "audit-logs", loadComponent: () => import("./chunk-MQVYOVOL.js").then((m) => m.AuditLogsComponent) },
      { path: "notifications", loadComponent: notifications }
    ]
  },
  // AUDITOR
  {
    path: "auditor",
    canActivate: [authGuard, roleGuard(["AUDITOR"])],
    loadComponent: layout,
    children: [
      { path: "", loadComponent: () => import("./chunk-C6THUJUA.js").then((m) => m.AuditorDashboardComponent) },
      { path: "audit-logs", loadComponent: () => import("./chunk-ABIUMMTA.js").then((m) => m.AuditorAuditLogsComponent) },
      { path: "packages", loadComponent: () => import("./chunk-XLZDW2EE.js").then((m) => m.PackagesComponent) },
      { path: "certificates", loadComponent: () => import("./chunk-ZJYMAZX6.js").then((m) => m.AuditorCertificatesComponent) },
      { path: "reports", loadComponent: () => import("./chunk-FXEHJEPU.js").then((m) => m.AuditorReportsComponent) },
      { path: "notifications", loadComponent: notifications }
    ]
  },
  { path: "**", redirectTo: "login" }
];

// src/app/core/interceptors/auth.interceptor.ts
var authInterceptor = (req, next) => {
  const tokenService = inject(TokenService);
  const router = inject(Router);
  const token = tokenService.getToken();
  const authReq = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
  return next(authReq).pipe(catchError((err) => {
    if (err.status === 401) {
      tokenService.clear();
      router.navigate(["/login"]);
    }
    return throwError(() => err);
  }));
};

// src/app/core/interceptors/notification-refresh.interceptor.ts
var notificationRefreshInterceptor = (req, next) => {
  const bus = inject(NotificationSignalService);
  const isMutation = ["POST", "PUT", "PATCH", "DELETE"].includes(req.method);
  const isNotificationEndpoint = req.url.includes("/notifications");
  return next(req).pipe(tap((event) => {
    if (event instanceof HttpResponse && event.status >= 200 && event.status < 300 && isMutation && !isNotificationEndpoint) {
      bus.refresh();
    }
  }));
};

// src/app/app.config.ts
var appConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([authInterceptor, notificationRefreshInterceptor]))
  ]
};

// src/app/app.component.ts
var AppComponent = class _AppComponent {
  static {
    this.\u0275fac = function AppComponent_Factory(t) {
      return new (t || _AppComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 1, vars: 0, template: function AppComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "router-outlet");
      }
    }, dependencies: [RouterOutlet], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src\\app\\app.component.ts", lineNumber: 10 });
})();

// src/main.ts
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
//# sourceMappingURL=main.js.map
