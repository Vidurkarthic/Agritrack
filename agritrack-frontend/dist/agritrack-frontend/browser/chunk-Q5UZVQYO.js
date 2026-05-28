import {
  TransportService
} from "./chunk-WEOSATCZ.js";
import {
  WarehouseService
} from "./chunk-S4QLPCE4.js";
import {
  NotificationService
} from "./chunk-WFUEFSJO.js";
import {
  RouterLink
} from "./chunk-EZ2KDHHB.js";
import {
  AuthService
} from "./chunk-VM3XSDZY.js";
import "./chunk-UNDL5YA3.js";
import "./chunk-DZZWG5BW.js";
import {
  CommonModule,
  inject,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QYBCP5YR.js";

// src/app/features/admin/dashboard/admin-dashboard.component.ts
var AdminDashboardComponent = class _AdminDashboardComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.wh = inject(WarehouseService);
    this.tr = inject(TransportService);
    this.notif = inject(NotificationService);
    this.user = this.auth.currentUser();
    this.users = [];
    this.warehouses = [];
    this.vehicles = [];
    this.kpis = [];
    this.loading = false;
  }
  countByRole(role) {
    return this.users.filter((u) => u.role === role).length;
  }
  ngOnInit() {
    this.loading = true;
    this.auth.listUsers().subscribe({ next: (l) => this.users = l || [], error: () => {
    } });
    this.wh.list().subscribe({ next: (l) => this.warehouses = l || [], error: () => {
    } });
    this.tr.listVehicles().subscribe({ next: (l) => this.vehicles = l || [], error: () => {
    } });
    this.notif.listKPIs().subscribe({ next: (l) => {
      this.kpis = l || [];
      this.loading = false;
    }, error: () => {
      this.loading = false;
    } });
  }
  static {
    this.\u0275fac = function AdminDashboardComponent_Factory(t) {
      return new (t || _AdminDashboardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminDashboardComponent, selectors: [["app-admin-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 75, vars: 13, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], [1, "text-muted"], [1, "badge", "bg-danger"], [1, "row", "g-3", "mb-3"], [1, "col-md-3"], [1, "card", "card-stat", "shadow-sm"], [1, "card-body"], [1, "label"], [1, "value"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#0d6efd"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#ffc107"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#198754"], [1, "col-md-8"], [1, "card", "shadow-sm", "h-100"], [1, "card-title", "mb-3"], [1, "d-flex", "flex-wrap", "gap-2"], [1, "badge", "bg-success", "px-3", "py-2"], [1, "badge", "bg-info", "text-dark", "px-3", "py-2"], [1, "badge", "bg-primary", "px-3", "py-2"], [1, "badge", "bg-warning", "text-dark", "px-3", "py-2"], [1, "badge", "bg-secondary", "px-3", "py-2"], [1, "badge", "bg-danger", "px-3", "py-2"], [1, "badge", "bg-dark", "px-3", "py-2"], [1, "col-md-4"], [1, "card-title"], ["routerLink", "/admin/users", 1, "d-block"], ["routerLink", "/admin/warehouses", 1, "d-block"], ["routerLink", "/admin/vehicles", 1, "d-block"], ["routerLink", "/admin/reports", 1, "d-block"], ["routerLink", "/admin/audit-logs", 1, "d-block"]], template: function AdminDashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div")(2, "h3", 1);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "small", 2);
        \u0275\u0275text(5, "Administrator Panel");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "span", 3);
        \u0275\u0275text(7, "ADMIN");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "div", 4)(9, "div", 5)(10, "div", 6)(11, "div", 7)(12, "div", 8);
        \u0275\u0275text(13, "Total Users");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "div", 9);
        \u0275\u0275text(15);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(16, "div", 5)(17, "div", 10)(18, "div", 7)(19, "div", 8);
        \u0275\u0275text(20, "Warehouses");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "div", 9);
        \u0275\u0275text(22);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(23, "div", 5)(24, "div", 11)(25, "div", 7)(26, "div", 8);
        \u0275\u0275text(27, "Vehicles");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "div", 9);
        \u0275\u0275text(29);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(30, "div", 5)(31, "div", 12)(32, "div", 7)(33, "div", 8);
        \u0275\u0275text(34, "KPIs Tracked");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "div", 9);
        \u0275\u0275text(36);
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(37, "div", 4)(38, "div", 13)(39, "div", 14)(40, "div", 7)(41, "h5", 15);
        \u0275\u0275text(42, "Users by Role");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(43, "div", 16)(44, "span", 17);
        \u0275\u0275text(45);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(46, "span", 18);
        \u0275\u0275text(47);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(48, "span", 19);
        \u0275\u0275text(49);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(50, "span", 20);
        \u0275\u0275text(51);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(52, "span", 21);
        \u0275\u0275text(53);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(54, "span", 17);
        \u0275\u0275text(55);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(56, "span", 22);
        \u0275\u0275text(57);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(58, "span", 23);
        \u0275\u0275text(59);
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(60, "div", 24)(61, "div", 14)(62, "div", 7)(63, "h5", 25);
        \u0275\u0275text(64, "Quick Links");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(65, "a", 26);
        \u0275\u0275text(66, "\u2192 Manage users & roles");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(67, "a", 27);
        \u0275\u0275text(68, "\u2192 Configure warehouses");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(69, "a", 28);
        \u0275\u0275text(70, "\u2192 Manage fleet");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(71, "a", 29);
        \u0275\u0275text(72, "\u2192 Generate reports");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(73, "a", 30);
        \u0275\u0275text(74, "\u2192 Audit logs");
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1("Welcome, ", ctx.user == null ? null : ctx.user.name, "");
        \u0275\u0275advance(12);
        \u0275\u0275textInterpolate(ctx.users.length);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.warehouses.length);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.vehicles.length);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.kpis.length);
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate1("Farmer: ", ctx.countByRole("FARMER"), "");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("Warehouse: ", ctx.countByRole("WAREHOUSE"), "");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("Dispatcher: ", ctx.countByRole("DISPATCHER"), "");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("Driver: ", ctx.countByRole("DRIVER"), "");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("Inspector: ", ctx.countByRole("INSPECTOR"), "");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("Buyer: ", ctx.countByRole("BUYER"), "");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("Admin: ", ctx.countByRole("ADMIN"), "");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("Auditor: ", ctx.countByRole("AUDITOR"), "");
      }
    }, dependencies: [CommonModule, RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminDashboardComponent, { className: "AdminDashboardComponent", filePath: "src\\app\\features\\admin\\dashboard\\admin-dashboard.component.ts", lineNumber: 19 });
})();
export {
  AdminDashboardComponent
};
//# sourceMappingURL=chunk-Q5UZVQYO.js.map
