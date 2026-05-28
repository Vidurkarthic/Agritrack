import {
  InspectionService
} from "./chunk-66Q6XDRG.js";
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
  DecimalPipe,
  inject,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QYBCP5YR.js";

// src/app/features/inspector/dashboard/inspector-dashboard.component.ts
var InspectorDashboardComponent = class _InspectorDashboardComponent {
  constructor() {
    this.inspection = inject(InspectionService);
    this.auth = inject(AuthService);
    this.user = this.auth.currentUser();
    this.loading = false;
    this.inspections = [];
    this.spoilage = [];
    this.certs = [];
  }
  get totalSpoiledKg() {
    return this.spoilage.reduce((s, r) => s + (Number(r.quantityKg) || 0), 0);
  }
  get activeCerts() {
    return this.certs.filter((c) => (c.status || "").toUpperCase() === "ACTIVE").length;
  }
  ngOnInit() {
    this.loading = true;
    this.inspection.listInspections().subscribe({ next: (l) => this.inspections = l || [], error: () => {
    } });
    this.inspection.listSpoilage().subscribe({ next: (l) => this.spoilage = l || [], error: () => {
    } });
    this.inspection.listCertificates().subscribe({
      next: (l) => {
        this.certs = l || [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
  static {
    this.\u0275fac = function InspectorDashboardComponent_Factory(t) {
      return new (t || _InspectorDashboardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InspectorDashboardComponent, selectors: [["app-inspector-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 68, vars: 9, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], [1, "text-muted"], [1, "badge", "bg-success"], [1, "row", "g-3", "mb-3"], [1, "col-md-3"], [1, "card", "card-stat", "shadow-sm"], [1, "card-body"], [1, "label"], [1, "value"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#dc3545"], [1, "text-muted", 2, "font-size", "0.7rem"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#198754"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#0d6efd"], [1, "row", "g-3"], [1, "col-md-4"], ["routerLink", "/inspector/inspections", 1, "text-decoration-none"], [1, "card", "shadow-sm", "h-100"], [1, "bi", "bi-search", "text-primary"], [1, "text-muted", "small", "mb-0"], ["routerLink", "/inspector/spoilage", 1, "text-decoration-none"], [1, "bi", "bi-x-octagon", "text-danger"], ["routerLink", "/inspector/certificates", 1, "text-decoration-none"], [1, "bi", "bi-patch-check", "text-success"]], template: function InspectorDashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div")(2, "h3", 1);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "small", 2);
        \u0275\u0275text(5, "Quality Inspector");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "span", 3);
        \u0275\u0275text(7, "INSPECTOR");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "div", 4)(9, "div", 5)(10, "div", 6)(11, "div", 7)(12, "div", 8);
        \u0275\u0275text(13, "Inspections");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "div", 9);
        \u0275\u0275text(15);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(16, "div", 5)(17, "div", 10)(18, "div", 7)(19, "div", 8);
        \u0275\u0275text(20, "Spoilage events");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "div", 9);
        \u0275\u0275text(22);
        \u0275\u0275elementStart(23, "small", 11);
        \u0275\u0275text(24);
        \u0275\u0275pipe(25, "number");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(26, "div", 5)(27, "div", 12)(28, "div", 7)(29, "div", 8);
        \u0275\u0275text(30, "Certificates issued");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "div", 9);
        \u0275\u0275text(32);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(33, "div", 5)(34, "div", 13)(35, "div", 7)(36, "div", 8);
        \u0275\u0275text(37, "Active certificates");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(38, "div", 9);
        \u0275\u0275text(39);
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(40, "div", 14)(41, "div", 15)(42, "a", 16)(43, "div", 17)(44, "div", 7)(45, "h5");
        \u0275\u0275element(46, "i", 18);
        \u0275\u0275text(47, " Inspections");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(48, "p", 19);
        \u0275\u0275text(49, "Record condition rating and findings on consignments.");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(50, "div", 15)(51, "a", 20)(52, "div", 17)(53, "div", 7)(54, "h5");
        \u0275\u0275element(55, "i", 21);
        \u0275\u0275text(56, " Spoilage Records");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(57, "p", 19);
        \u0275\u0275text(58, "Log spoilage with reason \u2014 auto-marks the consignment as SPOILED.");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(59, "div", 15)(60, "a", 22)(61, "div", 17)(62, "div", 7)(63, "h5");
        \u0275\u0275element(64, "i", 23);
        \u0275\u0275text(65, " Compliance Certificates");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(66, "p", 19);
        \u0275\u0275text(67, "Issue certificates for consignments that pass inspection.");
        \u0275\u0275elementEnd()()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1("Welcome, ", ctx.user == null ? null : ctx.user.name, "");
        \u0275\u0275advance(12);
        \u0275\u0275textInterpolate(ctx.inspections.length);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1("", ctx.spoilage.length, " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("(", \u0275\u0275pipeBind2(25, 6, ctx.totalSpoiledKg, "1.0-0"), " kg)");
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.certs.length);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.activeCerts);
      }
    }, dependencies: [CommonModule, DecimalPipe, RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InspectorDashboardComponent, { className: "InspectorDashboardComponent", filePath: "src\\app\\features\\inspector\\dashboard\\inspector-dashboard.component.ts", lineNumber: 16 });
})();
export {
  InspectorDashboardComponent
};
//# sourceMappingURL=chunk-XTYB42Q3.js.map
