import {
  TransportService
} from "./chunk-WEOSATCZ.js";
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
  DatePipe,
  NgClass,
  NgForOf,
  NgIf,
  inject,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QYBCP5YR.js";

// src/app/features/dispatcher/dashboard/dispatcher-dashboard.component.ts
function DispatcherDashboardComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function DispatcherDashboardComponent_div_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "span");
    \u0275\u0275element(2, "i", 23);
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " route conflict(s) detected.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 24);
    \u0275\u0275text(7, "Review conflicts \u2192");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.conflicts.length);
  }
}
function DispatcherDashboardComponent_div_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "i", 25);
    \u0275\u0275text(2, " Loading...");
    \u0275\u0275elementEnd();
  }
}
function DispatcherDashboardComponent_div_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275text(1, " No routes yet. ");
    \u0275\u0275elementStart(2, "a", 26);
    \u0275\u0275text(3, "Schedule your first route");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, ". ");
    \u0275\u0275elementEnd();
  }
}
function DispatcherDashboardComponent_div_48_tr_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td")(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td")(7, "small");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td")(11, "small");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td")(15, "span", 30);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const r_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", r_r2.routeId, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r2.vehicleRegNumber);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(9, 6, r_r2.startAt, "short"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(13, 9, r_r2.endAt, "short"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r0.statusBadge(r_r2.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r2.status);
  }
}
function DispatcherDashboardComponent_div_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "table", 28)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Vehicle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Start");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "End");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Status");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "tbody");
    \u0275\u0275template(15, DispatcherDashboardComponent_div_48_tr_15_Template, 17, 12, "tr", 29);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275property("ngForOf", ctx_r0.recentRoutes);
  }
}
var DispatcherDashboardComponent = class _DispatcherDashboardComponent {
  constructor() {
    this.transport = inject(TransportService);
    this.auth = inject(AuthService);
    this.user = this.auth.currentUser();
    this.loading = false;
    this.error = "";
    this.routes = [];
    this.vehicles = [];
    this.conflicts = [];
  }
  get recentRoutes() {
    return [...this.routes].sort((a, b) => new Date(b.startAt).getTime() - new Date(a.startAt).getTime()).slice(0, 5);
  }
  count(status) {
    return this.routes.filter((r) => (r.status || "").toUpperCase() === status).length;
  }
  ngOnInit() {
    this.loading = true;
    this.transport.listVehicles().subscribe({ next: (v) => this.vehicles = v || [], error: () => {
    } });
    this.transport.listConflicts().subscribe({ next: (c) => this.conflicts = c || [], error: () => {
    } });
    this.transport.listRoutes().subscribe({
      next: (r) => {
        this.routes = r || [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load routes";
      }
    });
  }
  statusBadge(s) {
    switch ((s || "").toUpperCase()) {
      case "PLANNED":
        return "bg-secondary";
      case "IN_PROGRESS":
        return "bg-primary";
      case "COMPLETED":
        return "bg-success";
      case "CANCELLED":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  }
  static {
    this.\u0275fac = function DispatcherDashboardComponent_Factory(t) {
      return new (t || _DispatcherDashboardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DispatcherDashboardComponent, selectors: [["app-dispatcher-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 49, vars: 10, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], [1, "text-muted"], [1, "badge", "bg-success"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], [1, "row", "g-3", "mb-3"], [1, "col-md-3"], [1, "card", "card-stat", "shadow-sm"], [1, "card-body"], [1, "label"], [1, "value"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#0d6efd"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#6c757d"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#dc3545"], ["class", "alert alert-warning d-flex justify-content-between align-items-center", 4, "ngIf"], [1, "card", "shadow-sm"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-2"], [1, "card-title", "mb-0"], ["routerLink", "/dispatcher/routes", 1, "btn", "btn-sm", "btn-outline-primary"], ["class", "text-muted", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-warning", "d-flex", "justify-content-between", "align-items-center"], [1, "bi", "bi-exclamation-triangle-fill"], ["routerLink", "/dispatcher/conflicts", 1, "alert-link"], [1, "bi", "bi-arrow-clockwise"], ["routerLink", "/dispatcher/routes", 1, "alert-link"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle", "mb-0"], [4, "ngFor", "ngForOf"], [1, "badge", 3, "ngClass"]], template: function DispatcherDashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div")(2, "h3", 1);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "small", 2);
        \u0275\u0275text(5, "Transport Dispatcher");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "span", 3);
        \u0275\u0275text(7, "DISPATCHER");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(8, DispatcherDashboardComponent_div_8_Template, 2, 1, "div", 4);
        \u0275\u0275elementStart(9, "div", 5)(10, "div", 6)(11, "div", 7)(12, "div", 8)(13, "div", 9);
        \u0275\u0275text(14, "Total Routes");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "div", 10);
        \u0275\u0275text(16);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(17, "div", 6)(18, "div", 11)(19, "div", 8)(20, "div", 9);
        \u0275\u0275text(21, "In Progress");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div", 10);
        \u0275\u0275text(23);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(24, "div", 6)(25, "div", 12)(26, "div", 8)(27, "div", 9);
        \u0275\u0275text(28, "Vehicles Available");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "div", 10);
        \u0275\u0275text(30);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(31, "div", 6)(32, "div", 13)(33, "div", 8)(34, "div", 9);
        \u0275\u0275text(35, "Route Conflicts");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "div", 10);
        \u0275\u0275text(37);
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275template(38, DispatcherDashboardComponent_div_38_Template, 8, 1, "div", 14);
        \u0275\u0275elementStart(39, "div", 15)(40, "div", 8)(41, "div", 16)(42, "h5", 17);
        \u0275\u0275text(43, "Recent Routes");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "a", 18);
        \u0275\u0275text(45, "View all");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(46, DispatcherDashboardComponent_div_46_Template, 3, 0, "div", 19)(47, DispatcherDashboardComponent_div_47_Template, 5, 0, "div", 19)(48, DispatcherDashboardComponent_div_48_Template, 16, 1, "div", 20);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1("Welcome, ", ctx.user == null ? null : ctx.user.name, "");
        \u0275\u0275advance(5);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.routes.length);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.count("IN_PROGRESS"));
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.vehicles.length);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.conflicts.length);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.conflicts.length > 0);
        \u0275\u0275advance(8);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.recentRoutes.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.recentRoutes.length > 0);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DatePipe, RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DispatcherDashboardComponent, { className: "DispatcherDashboardComponent", filePath: "src\\app\\features\\dispatcher\\dashboard\\dispatcher-dashboard.component.ts", lineNumber: 14 });
})();
export {
  DispatcherDashboardComponent
};
//# sourceMappingURL=chunk-P4WKEDKM.js.map
