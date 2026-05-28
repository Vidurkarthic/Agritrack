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
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QYBCP5YR.js";

// src/app/features/buyer/dashboard/buyer-dashboard.component.ts
function BuyerDashboardComponent_div_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "span");
    \u0275\u0275element(2, "i", 21);
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " manifest(s) delivered and waiting for your confirmation.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 22);
    \u0275\u0275text(7, "Review them \u2192");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.awaitingConfirm.length);
  }
}
function BuyerDashboardComponent_div_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "i", 23);
    \u0275\u0275text(2, " Loading...");
    \u0275\u0275elementEnd();
  }
}
function BuyerDashboardComponent_div_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275text(1, "No manifests yet.");
    \u0275\u0275elementEnd();
  }
}
function BuyerDashboardComponent_div_47_tr_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td")(8, "span", 27);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const m_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", m_r2.manifestId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Route #", m_r2.routeId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r2.vehicleRegNumber);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.manifestBadge(m_r2.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r2.status);
  }
}
function BuyerDashboardComponent_div_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "table", 25)(2, "thead")(3, "tr")(4, "th");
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
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "tbody");
    \u0275\u0275template(13, BuyerDashboardComponent_div_47_tr_13_Template, 10, 5, "tr", 26);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(13);
    \u0275\u0275property("ngForOf", ctx_r0.manifests.slice(0, 5));
  }
}
var BuyerDashboardComponent = class _BuyerDashboardComponent {
  constructor() {
    this.delivery = inject(DeliveryService);
    this.auth = inject(AuthService);
    this.user = this.auth.currentUser();
    this.loading = false;
    this.manifests = [];
  }
  count(status) {
    return this.manifests.filter((m) => (m.status || "").toUpperCase() === status).length;
  }
  get awaitingConfirm() {
    return this.manifests.filter((m) => (m.status || "").toUpperCase() === "DELIVERED");
  }
  ngOnInit() {
    this.loading = true;
    this.delivery.listManifests().subscribe({
      next: (l) => {
        this.manifests = l || [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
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
        return "bg-warning text-dark";
      case "CLOSED":
        return "bg-success";
      default:
        return "bg-secondary";
    }
  }
  static {
    this.\u0275fac = function BuyerDashboardComponent_Factory(t) {
      return new (t || _BuyerDashboardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BuyerDashboardComponent, selectors: [["app-buyer-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 48, vars: 9, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], [1, "text-muted"], [1, "badge", "bg-success"], [1, "row", "g-3", "mb-3"], [1, "col-md-3"], [1, "card", "card-stat", "shadow-sm"], [1, "card-body"], [1, "label"], [1, "value"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#0d6efd"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#ffc107"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#198754"], ["class", "alert alert-warning d-flex justify-content-between align-items-center", 4, "ngIf"], [1, "card", "shadow-sm"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-2"], [1, "card-title", "mb-0"], ["routerLink", "/buyer/manifests", 1, "btn", "btn-sm", "btn-outline-primary"], ["class", "text-muted", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "alert", "alert-warning", "d-flex", "justify-content-between", "align-items-center"], [1, "bi", "bi-clock-history"], ["routerLink", "/buyer/manifests", 1, "alert-link"], [1, "bi", "bi-arrow-clockwise"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle", "mb-0"], [4, "ngFor", "ngForOf"], [1, "badge", 3, "ngClass"]], template: function BuyerDashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div")(2, "h3", 1);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "small", 2);
        \u0275\u0275text(5, "Buyer Portal");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "span", 3);
        \u0275\u0275text(7, "BUYER");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "div", 4)(9, "div", 5)(10, "div", 6)(11, "div", 7)(12, "div", 8);
        \u0275\u0275text(13, "Total Manifests");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "div", 9);
        \u0275\u0275text(15);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(16, "div", 5)(17, "div", 10)(18, "div", 7)(19, "div", 8);
        \u0275\u0275text(20, "In Transit");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "div", 9);
        \u0275\u0275text(22);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(23, "div", 5)(24, "div", 11)(25, "div", 7)(26, "div", 8);
        \u0275\u0275text(27, "Awaiting Your Confirm");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "div", 9);
        \u0275\u0275text(29);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(30, "div", 5)(31, "div", 12)(32, "div", 7)(33, "div", 8);
        \u0275\u0275text(34, "Confirmed");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "div", 9);
        \u0275\u0275text(36);
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275template(37, BuyerDashboardComponent_div_37_Template, 8, 1, "div", 13);
        \u0275\u0275elementStart(38, "div", 14)(39, "div", 7)(40, "div", 15)(41, "h5", 16);
        \u0275\u0275text(42, "Recent Manifests");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(43, "a", 17);
        \u0275\u0275text(44, "View all");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(45, BuyerDashboardComponent_div_45_Template, 3, 0, "div", 18)(46, BuyerDashboardComponent_div_46_Template, 2, 0, "div", 18)(47, BuyerDashboardComponent_div_47_Template, 14, 1, "div", 19);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1("Welcome, ", ctx.user == null ? null : ctx.user.name, "");
        \u0275\u0275advance(12);
        \u0275\u0275textInterpolate(ctx.manifests.length);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.count("IN_TRANSIT"));
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.awaitingConfirm.length);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.count("CLOSED"));
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.awaitingConfirm.length > 0);
        \u0275\u0275advance(8);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.manifests.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.manifests.length > 0);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BuyerDashboardComponent, { className: "BuyerDashboardComponent", filePath: "src\\app\\features\\buyer\\dashboard\\buyer-dashboard.component.ts", lineNumber: 14 });
})();
export {
  BuyerDashboardComponent
};
//# sourceMappingURL=chunk-5NM7WWVF.js.map
