import {
  InspectionService
} from "./chunk-66Q6XDRG.js";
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
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QYBCP5YR.js";

// src/app/features/auditor/dashboard/auditor-dashboard.component.ts
var AuditorDashboardComponent = class _AuditorDashboardComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.notif = inject(NotificationService);
    this.inspection = inject(InspectionService);
    this.user = this.auth.currentUser();
    this.logs = [];
    this.packages = [];
    this.reports = [];
    this.certs = [];
    this.loading = false;
  }
  ngOnInit() {
    this.loading = true;
    this.auth.auditLogs().subscribe({ next: (l) => this.logs = l || [], error: () => {
    } });
    this.notif.listAuditPackages().subscribe({ next: (l) => this.packages = l || [], error: () => {
    } });
    this.notif.listReports().subscribe({ next: (l) => this.reports = l || [], error: () => {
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
    this.\u0275fac = function AuditorDashboardComponent_Factory(t) {
      return new (t || _AuditorDashboardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AuditorDashboardComponent, selectors: [["app-auditor-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 74, vars: 5, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], [1, "text-muted"], [1, "badge", "bg-dark"], [1, "row", "g-3", "mb-3"], [1, "col-md-3"], [1, "card", "card-stat", "shadow-sm"], [1, "card-body"], [1, "label"], [1, "value"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#0d6efd"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#198754"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#ffc107"], [1, "row", "g-3"], ["routerLink", "/auditor/audit-logs", 1, "text-decoration-none"], [1, "card", "shadow-sm", "h-100"], [1, "bi", "bi-shield-lock", "text-primary"], ["routerLink", "/auditor/packages", 1, "text-decoration-none"], [1, "bi", "bi-archive", "text-success"], ["routerLink", "/auditor/certificates", 1, "text-decoration-none"], [1, "bi", "bi-patch-check", "text-info"], ["routerLink", "/auditor/reports", 1, "text-decoration-none"], [1, "bi", "bi-graph-up", "text-warning"]], template: function AuditorDashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div")(2, "h3", 1);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "small", 2);
        \u0275\u0275text(5, "Compliance & Audit");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "span", 3);
        \u0275\u0275text(7, "AUDITOR");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "div", 4)(9, "div", 5)(10, "div", 6)(11, "div", 7)(12, "div", 8);
        \u0275\u0275text(13, "Audit log entries");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "div", 9);
        \u0275\u0275text(15);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(16, "div", 5)(17, "div", 10)(18, "div", 7)(19, "div", 8);
        \u0275\u0275text(20, "Audit packages");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "div", 9);
        \u0275\u0275text(22);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(23, "div", 5)(24, "div", 11)(25, "div", 7)(26, "div", 8);
        \u0275\u0275text(27, "Certificates");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "div", 9);
        \u0275\u0275text(29);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(30, "div", 5)(31, "div", 12)(32, "div", 7)(33, "div", 8);
        \u0275\u0275text(34, "Reports");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "div", 9);
        \u0275\u0275text(36);
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(37, "div", 13)(38, "div", 5)(39, "a", 14)(40, "div", 15)(41, "div", 7)(42, "h6");
        \u0275\u0275element(43, "i", 16);
        \u0275\u0275text(44, " Audit Logs");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(45, "small", 2);
        \u0275\u0275text(46, "Append-only system trail");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(47, "div", 5)(48, "a", 17)(49, "div", 15)(50, "div", 7)(51, "h6");
        \u0275\u0275element(52, "i", 18);
        \u0275\u0275text(53, " Audit Packages");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(54, "small", 2);
        \u0275\u0275text(55, "Generate exportable bundles");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(56, "div", 5)(57, "a", 19)(58, "div", 15)(59, "div", 7)(60, "h6");
        \u0275\u0275element(61, "i", 20);
        \u0275\u0275text(62, " Certificates");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(63, "small", 2);
        \u0275\u0275text(64, "Compliance certificates issued");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(65, "div", 5)(66, "a", 21)(67, "div", 15)(68, "div", 7)(69, "h6");
        \u0275\u0275element(70, "i", 22);
        \u0275\u0275text(71, " Reports");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(72, "small", 2);
        \u0275\u0275text(73, "Regulatory reports");
        \u0275\u0275elementEnd()()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1("Welcome, ", ctx.user == null ? null : ctx.user.name, "");
        \u0275\u0275advance(12);
        \u0275\u0275textInterpolate(ctx.logs.length);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.packages.length);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.certs.length);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.reports.length);
      }
    }, dependencies: [CommonModule, RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AuditorDashboardComponent, { className: "AuditorDashboardComponent", filePath: "src\\app\\features\\auditor\\dashboard\\auditor-dashboard.component.ts", lineNumber: 17 });
})();
export {
  AuditorDashboardComponent
};
//# sourceMappingURL=chunk-C6THUJUA.js.map
