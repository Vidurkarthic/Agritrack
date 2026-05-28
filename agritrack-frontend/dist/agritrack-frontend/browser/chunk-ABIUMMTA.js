import {
  AuthService
} from "./chunk-VM3XSDZY.js";
import "./chunk-UNDL5YA3.js";
import "./chunk-DZZWG5BW.js";
import {
  CommonModule,
  DatePipe,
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
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QYBCP5YR.js";

// src/app/features/auditor/audit-logs/auditor-audit-logs.component.ts
function AuditorAuditLogsComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function AuditorAuditLogsComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275element(1, "i", 3);
    \u0275\u0275text(2, " Loading...");
    \u0275\u0275elementEnd();
  }
}
function AuditorAuditLogsComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1, "No audit entries yet.");
    \u0275\u0275elementEnd();
  }
}
function AuditorAuditLogsComponent_div_14_tr_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td")(6, "span", 16);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td")(13, "small", 12);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const l_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", l_r2.auditId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", l_r2.userId, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(l_r2.action);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r2.entity);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r2.entityId);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(15, 6, l_r2.timestamp, "medium"));
  }
}
function AuditorAuditLogsComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "table", 14)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "User");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Action");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Entity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Entity ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Timestamp");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275template(17, AuditorAuditLogsComponent_div_14_tr_17_Template, 16, 9, "tr", 15);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(17);
    \u0275\u0275property("ngForOf", ctx_r0.logs);
  }
}
var AuditorAuditLogsComponent = class _AuditorAuditLogsComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.logs = [];
    this.loading = false;
    this.error = "";
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    this.error = "";
    this.auth.auditLogs().subscribe({
      next: (l) => {
        this.logs = l || [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load audit logs";
      }
    });
  }
  static {
    this.\u0275fac = function AuditorAuditLogsComponent_Factory(t) {
      return new (t || _AuditorAuditLogsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AuditorAuditLogsComponent, selectors: [["app-auditor-audit-logs"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 15, vars: 5, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], [1, "btn", "btn-outline-primary", "btn-sm", 3, "click", "disabled"], [1, "bi", "bi-arrow-clockwise"], [1, "alert", "alert-info", "py-2", "small"], [1, "bi", "bi-info-circle"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], [1, "card", "shadow-sm"], [1, "card-body"], ["class", "text-muted", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "alert", "alert-danger", "py-2", "small"], [1, "text-muted"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle"], [4, "ngFor", "ngForOf"], [1, "badge", "bg-primary"]], template: function AuditorAuditLogsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "Audit Logs");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "button", 2);
        \u0275\u0275listener("click", function AuditorAuditLogsComponent_Template_button_click_3_listener() {
          return ctx.load();
        });
        \u0275\u0275element(4, "i", 3);
        \u0275\u0275text(5, " Refresh ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 4);
        \u0275\u0275element(7, "i", 5);
        \u0275\u0275text(8, " Append-only system audit trail (read-only).\n");
        \u0275\u0275elementEnd();
        \u0275\u0275template(9, AuditorAuditLogsComponent_div_9_Template, 2, 1, "div", 6);
        \u0275\u0275elementStart(10, "div", 7)(11, "div", 8);
        \u0275\u0275template(12, AuditorAuditLogsComponent_div_12_Template, 3, 0, "div", 9)(13, AuditorAuditLogsComponent_div_13_Template, 2, 0, "div", 9)(14, AuditorAuditLogsComponent_div_14_Template, 18, 1, "div", 10);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", ctx.loading);
        \u0275\u0275advance(6);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.logs.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.logs.length > 0);
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, DatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AuditorAuditLogsComponent, { className: "AuditorAuditLogsComponent", filePath: "src\\app\\features\\auditor\\audit-logs\\auditor-audit-logs.component.ts", lineNumber: 12 });
})();
export {
  AuditorAuditLogsComponent
};
//# sourceMappingURL=chunk-ABIUMMTA.js.map
