import {
  TransportService
} from "./chunk-WEOSATCZ.js";
import "./chunk-UNDL5YA3.js";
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
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-QYBCP5YR.js";

// src/app/features/dispatcher/conflicts/conflicts.component.ts
function ConflictsComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function ConflictsComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275element(1, "i", 3);
    \u0275\u0275text(2, " Checking conflicts...");
    \u0275\u0275elementEnd();
  }
}
function ConflictsComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275element(1, "i", 13);
    \u0275\u0275text(2, " No route conflicts detected. All scheduled routes are clear. ");
    \u0275\u0275elementEnd();
  }
}
function ConflictsComponent_div_11_tr_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 17)(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td")(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "small", 11);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td")(9, "small");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "date");
    \u0275\u0275pipe(12, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td")(16, "small");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const c_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", c_r2.routeId, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r2.vehicleRegNumber);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(#", c_r2.vehicleId, ")");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind2(11, 7, c_r2.startAt, "short"), " \u2192 ", \u0275\u0275pipeBind2(12, 10, c_r2.endAt, "short"), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Route #", c_r2.conflictingRouteId, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r2.conflictReason);
  }
}
function ConflictsComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "table", 15)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Route");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Vehicle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Window");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Conflicts with");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Reason");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "tbody");
    \u0275\u0275template(15, ConflictsComponent_div_11_tr_15_Template, 18, 13, "tr", 16);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275property("ngForOf", ctx_r0.conflicts);
  }
}
var ConflictsComponent = class _ConflictsComponent {
  constructor() {
    this.transport = inject(TransportService);
    this.loading = false;
    this.error = "";
    this.conflicts = [];
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    this.error = "";
    this.transport.listConflicts().subscribe({
      next: (list) => {
        this.conflicts = list || [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load conflicts";
      }
    });
  }
  static {
    this.\u0275fac = function ConflictsComponent_Factory(t) {
      return new (t || _ConflictsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ConflictsComponent, selectors: [["app-conflicts"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 12, vars: 5, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], [1, "btn", "btn-outline-primary", "btn-sm", 3, "click", "disabled"], [1, "bi", "bi-arrow-clockwise"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], [1, "card", "shadow-sm"], [1, "card-body"], ["class", "text-muted", 4, "ngIf"], ["class", "text-success", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "alert", "alert-danger", "py-2", "small"], [1, "text-muted"], [1, "text-success"], [1, "bi", "bi-check-circle-fill"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle"], ["class", "table-warning", 4, "ngFor", "ngForOf"], [1, "table-warning"]], template: function ConflictsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "Route Conflicts");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "button", 2);
        \u0275\u0275listener("click", function ConflictsComponent_Template_button_click_3_listener() {
          return ctx.load();
        });
        \u0275\u0275element(4, "i", 3);
        \u0275\u0275text(5, " Refresh ");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(6, ConflictsComponent_div_6_Template, 2, 1, "div", 4);
        \u0275\u0275elementStart(7, "div", 5)(8, "div", 6);
        \u0275\u0275template(9, ConflictsComponent_div_9_Template, 3, 0, "div", 7)(10, ConflictsComponent_div_10_Template, 3, 0, "div", 8)(11, ConflictsComponent_div_11_Template, 16, 1, "div", 9);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", ctx.loading);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.conflicts.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.conflicts.length > 0);
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, DatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ConflictsComponent, { className: "ConflictsComponent", filePath: "src\\app\\features\\dispatcher\\conflicts\\conflicts.component.ts", lineNumber: 12 });
})();
export {
  ConflictsComponent
};
//# sourceMappingURL=chunk-MLYFCBSA.js.map
