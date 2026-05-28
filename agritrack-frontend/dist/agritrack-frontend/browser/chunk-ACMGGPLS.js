import {
  WarehouseService
} from "./chunk-S4QLPCE4.js";
import "./chunk-EZ2KDHHB.js";
import {
  AuthService
} from "./chunk-VM3XSDZY.js";
import "./chunk-UNDL5YA3.js";
import "./chunk-DZZWG5BW.js";
import {
  CommonModule,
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
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-QYBCP5YR.js";

// src/app/features/warehouse/dashboard/warehouse-dashboard.component.ts
function WarehouseDashboardComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function WarehouseDashboardComponent_div_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "i", 21);
    \u0275\u0275text(2, " Loading...");
    \u0275\u0275elementEnd();
  }
}
function WarehouseDashboardComponent_div_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275text(1, " No warehouses configured yet. Please ask an administrator to add warehouses before you can manage slots, conditions, or movements. ");
    \u0275\u0275elementEnd();
  }
}
function WarehouseDashboardComponent_div_49_tr_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "small", 2);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td")(13, "span", 25);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const w_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(w_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", w_r2.warehouseId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(w_r2.location);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", w_r2.capacityTon, " ton");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", w_r2.occupiedSlots, " / ", w_r2.totalSlots, "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.statusBadge(w_r2.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(w_r2.status);
  }
}
function WarehouseDashboardComponent_div_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "table", 23)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Location");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Capacity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Slots");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Status");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "tbody");
    \u0275\u0275template(15, WarehouseDashboardComponent_div_49_tr_15_Template, 15, 8, "tr", 24);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275property("ngForOf", ctx_r0.warehouses);
  }
}
var WarehouseDashboardComponent = class _WarehouseDashboardComponent {
  constructor() {
    this.warehouseService = inject(WarehouseService);
    this.auth = inject(AuthService);
    this.user = this.auth.currentUser();
    this.loading = false;
    this.error = "";
    this.warehouses = [];
  }
  get totalCapacityTon() {
    return this.warehouses.reduce((s, w) => s + (Number(w.capacityTon) || 0), 0);
  }
  get totalSlots() {
    return this.warehouses.reduce((s, w) => s + w.totalSlots, 0);
  }
  get occupiedSlots() {
    return this.warehouses.reduce((s, w) => s + w.occupiedSlots, 0);
  }
  get utilization() {
    return this.totalSlots > 0 ? Math.round(this.occupiedSlots / this.totalSlots * 100) : 0;
  }
  get activeWarehouses() {
    return this.warehouses.filter((w) => (w.status || "").toUpperCase() === "ACTIVE").length;
  }
  ngOnInit() {
    this.loading = true;
    this.warehouseService.list().subscribe({
      next: (list) => {
        this.warehouses = list || [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load warehouses";
      }
    });
  }
  statusBadge(s) {
    switch ((s || "").toUpperCase()) {
      case "ACTIVE":
        return "bg-success";
      case "INACTIVE":
        return "bg-secondary";
      case "MAINTENANCE":
        return "bg-warning text-dark";
      default:
        return "bg-secondary";
    }
  }
  static {
    this.\u0275fac = function WarehouseDashboardComponent_Factory(t) {
      return new (t || _WarehouseDashboardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WarehouseDashboardComponent, selectors: [["app-warehouse-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 50, vars: 13, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], [1, "text-muted"], [1, "badge", "bg-success"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], [1, "row", "g-3", "mb-3"], [1, "col-md-3"], [1, "card", "card-stat", "shadow-sm"], [1, "card-body"], [1, "label"], [1, "value"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#0d6efd"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#ffc107"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#198754"], [1, "card", "shadow-sm"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-2"], [1, "card-title", "mb-0"], [1, "bi", "bi-info-circle"], ["class", "text-muted", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "alert", "alert-danger", "py-2", "small"], [1, "bi", "bi-arrow-clockwise"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle", "mb-0"], [4, "ngFor", "ngForOf"], [1, "badge", 3, "ngClass"]], template: function WarehouseDashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div")(2, "h3", 1);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "small", 2);
        \u0275\u0275text(5, "Warehouse Operator Console");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "span", 3);
        \u0275\u0275text(7, "WAREHOUSE");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(8, WarehouseDashboardComponent_div_8_Template, 2, 1, "div", 4);
        \u0275\u0275elementStart(9, "div", 5)(10, "div", 6)(11, "div", 7)(12, "div", 8)(13, "div", 9);
        \u0275\u0275text(14, "Warehouses");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "div", 10);
        \u0275\u0275text(16);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(17, "div", 6)(18, "div", 11)(19, "div", 8)(20, "div", 9);
        \u0275\u0275text(21, "Total Capacity");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div", 10);
        \u0275\u0275text(23);
        \u0275\u0275pipe(24, "number");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(25, "div", 6)(26, "div", 12)(27, "div", 8)(28, "div", 9);
        \u0275\u0275text(29, "Slots (occ / total)");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "div", 10);
        \u0275\u0275text(31);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(32, "div", 6)(33, "div", 13)(34, "div", 8)(35, "div", 9);
        \u0275\u0275text(36, "Utilization");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(37, "div", 10);
        \u0275\u0275text(38);
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(39, "div", 14)(40, "div", 8)(41, "div", 15)(42, "h5", 16);
        \u0275\u0275text(43, "Warehouse Overview");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "small", 2);
        \u0275\u0275element(45, "i", 17);
        \u0275\u0275text(46, " Warehouses are configured by Admin");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(47, WarehouseDashboardComponent_div_47_Template, 3, 0, "div", 18)(48, WarehouseDashboardComponent_div_48_Template, 2, 0, "div", 18)(49, WarehouseDashboardComponent_div_49_Template, 16, 1, "div", 19);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1("Welcome, ", ctx.user == null ? null : ctx.user.name, "");
        \u0275\u0275advance(5);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.warehouses.length);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(24, 10, ctx.totalCapacityTon, "1.0-1"), " ton");
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate2("", ctx.occupiedSlots, " / ", ctx.totalSlots, "");
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1("", ctx.utilization, "%");
        \u0275\u0275advance(9);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.warehouses.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.warehouses.length > 0);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DecimalPipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WarehouseDashboardComponent, { className: "WarehouseDashboardComponent", filePath: "src\\app\\features\\warehouse\\dashboard\\warehouse-dashboard.component.ts", lineNumber: 14 });
})();
export {
  WarehouseDashboardComponent
};
//# sourceMappingURL=chunk-ACMGGPLS.js.map
