import {
  DeliveryService
} from "./chunk-DX3BKLT6.js";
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
  DecimalPipe,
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

// src/app/features/driver/dashboard/driver-dashboard.component.ts
function DriverDashboardComponent_div_8_Template(rf, ctx) {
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
function DriverDashboardComponent_div_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "i", 22);
    \u0275\u0275text(2, " Loading...");
    \u0275\u0275elementEnd();
  }
}
function DriverDashboardComponent_div_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275text(1, "No active manifests \u2014 you're all caught up.");
    \u0275\u0275elementEnd();
  }
}
function DriverDashboardComponent_div_50_tr_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td")(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td")(9, "span", 26);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "td")(12, "small", 2);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "date");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const m_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", m_r2.manifestId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Route #", m_r2.routeId, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(m_r2.vehicleRegNumber);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.manifestBadge(m_r2.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r2.status);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(14, 6, m_r2.createdAt, "short"));
  }
}
function DriverDashboardComponent_div_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23)(1, "table", 24)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Route");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Vehicle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Created");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "tbody");
    \u0275\u0275template(15, DriverDashboardComponent_div_50_tr_15_Template, 15, 9, "tr", 25);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275property("ngForOf", ctx_r0.activeManifests);
  }
}
var DriverDashboardComponent = class _DriverDashboardComponent {
  constructor() {
    this.delivery = inject(DeliveryService);
    this.auth = inject(AuthService);
    this.user = this.auth.currentUser();
    this.loading = false;
    this.error = "";
    this.manifests = [];
    this.trips = [];
  }
  count(status) {
    return this.manifests.filter((m) => (m.status || "").toUpperCase() === status).length;
  }
  get totalDistance() {
    return this.trips.reduce((s, t) => s + (Number(t.distanceKm) || 0), 0);
  }
  get activeManifests() {
    const active = this.manifests.filter((m) => {
      const s = (m.status || "").toUpperCase();
      return s === "DRAFT" || s === "ISSUED" || s === "IN_TRANSIT";
    });
    return active.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);
  }
  ngOnInit() {
    this.loading = true;
    this.delivery.listManifests().subscribe({
      next: (list) => {
        this.manifests = list || [];
        this.delivery.listTrips().subscribe({
          next: (trips) => {
            const all = trips || [];
            this.trips = this.user ? all.filter((t) => t.driverId === this.user.userId) : all;
            this.loading = false;
          },
          error: () => {
            this.loading = false;
          }
        });
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load manifests";
      }
    });
  }
  manifestBadge(s) {
    switch ((s || "").toUpperCase()) {
      case "DRAFT":
        return "bg-secondary";
      case "ISSUED":
        return "bg-info text-dark";
      case "IN_TRANSIT":
        return "bg-primary";
      case "DELIVERED":
        return "bg-success";
      case "CLOSED":
        return "bg-dark";
      default:
        return "bg-secondary";
    }
  }
  static {
    this.\u0275fac = function DriverDashboardComponent_Factory(t) {
      return new (t || _DriverDashboardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DriverDashboardComponent, selectors: [["app-driver-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 51, vars: 13, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], [1, "text-muted"], [1, "badge", "bg-success"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], [1, "row", "g-3", "mb-3"], [1, "col-md-3"], [1, "card", "card-stat", "shadow-sm"], [1, "card-body"], [1, "label"], [1, "value"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#0d6efd"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#198754"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#ffc107"], [1, "text-muted", 2, "font-size", "0.7rem"], [1, "card", "shadow-sm"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-2"], [1, "card-title", "mb-0"], ["routerLink", "/driver/manifests", 1, "btn", "btn-sm", "btn-outline-primary"], ["class", "text-muted", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "alert", "alert-danger", "py-2", "small"], [1, "bi", "bi-arrow-clockwise"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle", "mb-0"], [4, "ngFor", "ngForOf"], [1, "badge", 3, "ngClass"]], template: function DriverDashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div")(2, "h3", 1);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "small", 2);
        \u0275\u0275text(5, "Driver Console");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "span", 3);
        \u0275\u0275text(7, "DRIVER");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(8, DriverDashboardComponent_div_8_Template, 2, 1, "div", 4);
        \u0275\u0275elementStart(9, "div", 5)(10, "div", 6)(11, "div", 7)(12, "div", 8)(13, "div", 9);
        \u0275\u0275text(14, "Total Manifests");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "div", 10);
        \u0275\u0275text(16);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(17, "div", 6)(18, "div", 11)(19, "div", 8)(20, "div", 9);
        \u0275\u0275text(21, "In Transit");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div", 10);
        \u0275\u0275text(23);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(24, "div", 6)(25, "div", 12)(26, "div", 8)(27, "div", 9);
        \u0275\u0275text(28, "Delivered");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "div", 10);
        \u0275\u0275text(30);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(31, "div", 6)(32, "div", 13)(33, "div", 8)(34, "div", 9);
        \u0275\u0275text(35, "Trips Logged");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "div", 10);
        \u0275\u0275text(37);
        \u0275\u0275elementStart(38, "small", 14);
        \u0275\u0275text(39);
        \u0275\u0275pipe(40, "number");
        \u0275\u0275elementEnd()()()()()();
        \u0275\u0275elementStart(41, "div", 15)(42, "div", 8)(43, "div", 16)(44, "h5", 17);
        \u0275\u0275text(45, "Active Manifests");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(46, "a", 18);
        \u0275\u0275text(47, "View all");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(48, DriverDashboardComponent_div_48_Template, 3, 0, "div", 19)(49, DriverDashboardComponent_div_49_Template, 2, 0, "div", 19)(50, DriverDashboardComponent_div_50_Template, 16, 1, "div", 20);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1("Welcome, ", ctx.user == null ? null : ctx.user.name, "");
        \u0275\u0275advance(5);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.manifests.length);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.count("IN_TRANSIT"));
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.count("DELIVERED") + ctx.count("CLOSED"));
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1("", ctx.trips.length, " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("(", \u0275\u0275pipeBind2(40, 10, ctx.totalDistance, "1.0-0"), " km)");
        \u0275\u0275advance(9);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.activeManifests.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.activeManifests.length > 0);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DecimalPipe, DatePipe, RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DriverDashboardComponent, { className: "DriverDashboardComponent", filePath: "src\\app\\features\\driver\\dashboard\\driver-dashboard.component.ts", lineNumber: 14 });
})();
export {
  DriverDashboardComponent
};
//# sourceMappingURL=chunk-HIQAZVC3.js.map
