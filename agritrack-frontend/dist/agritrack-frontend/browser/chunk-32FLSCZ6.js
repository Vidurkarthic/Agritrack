import {
  NotificationService
} from "./chunk-WFUEFSJO.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  NumberValueAccessor,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-27HURNB2.js";
import "./chunk-UNDL5YA3.js";
import {
  CommonModule,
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
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QYBCP5YR.js";

// src/app/features/admin/kpis/kpis.component.ts
function AdminKpisComponent_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 9);
    \u0275\u0275listener("click", function AdminKpisComponent_button_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openCreate());
    });
    \u0275\u0275element(1, "i", 10);
    \u0275\u0275text(2, " New KPI ");
    \u0275\u0275elementEnd();
  }
}
function AdminKpisComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error);
  }
}
function AdminKpisComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.success);
  }
}
function AdminKpisComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 14)(2, "h5", 15);
    \u0275\u0275element(3, "i", 16);
    \u0275\u0275text(4, " New KPI");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 17);
    \u0275\u0275listener("ngSubmit", function AdminKpisComponent_div_6_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitCreate());
    });
    \u0275\u0275elementStart(6, "div", 18)(7, "div", 19)(8, "label", 20);
    \u0275\u0275text(9, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 22)(12, "label", 20);
    \u0275\u0275text(13, "Definition");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 24)(16, "label", 20);
    \u0275\u0275text(17, "Target");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "input", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 24)(20, "label", 20);
    \u0275\u0275text(21, "Current");
    \u0275\u0275elementEnd();
    \u0275\u0275element(22, "input", 26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 27)(24, "div", 19)(25, "label", 20);
    \u0275\u0275text(26, "Reporting Period");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "select", 28)(28, "option", 29);
    \u0275\u0275text(29, "DAILY");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "option", 30);
    \u0275\u0275text(31, "WEEKLY");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "option", 31);
    \u0275\u0275text(33, "MONTHLY");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "option", 32);
    \u0275\u0275text(35, "QUARTERLY");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(36, "div", 33)(37, "button", 34);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "button", 35);
    \u0275\u0275listener("click", function AdminKpisComponent_div_6_Template_button_click_39_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275text(40, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r1.createForm);
    \u0275\u0275advance(32);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.saving ? "Saving..." : "Save");
  }
}
function AdminKpisComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275element(1, "i", 37);
    \u0275\u0275text(2, " Loading...");
    \u0275\u0275elementEnd();
  }
}
function AdminKpisComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275text(1, "No KPIs configured yet.");
    \u0275\u0275elementEnd();
  }
}
function AdminKpisComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "div", 39)(2, "div", 14)(3, "h6", 40);
    \u0275\u0275text(4);
    \u0275\u0275elementStart(5, "small", 41);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "p", 42);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 43)(10, "span", 44);
    \u0275\u0275text(11);
    \u0275\u0275elementStart(12, "small", 41);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "small", 41);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 45);
    \u0275\u0275element(17, "div", 46);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const k_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", k_r4.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", k_r4.kpiId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(k_r4.definition);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", k_r4.currentValue, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("/ ", k_r4.target, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(k_r4.reportingPeriod);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r1.progress(k_r4), "%");
  }
}
var AdminKpisComponent = class _AdminKpisComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.notif = inject(NotificationService);
    this.kpis = [];
    this.loading = false;
    this.saving = false;
    this.error = "";
    this.success = "";
    this.showCreate = false;
    this.createForm = this.fb.group({
      name: ["", Validators.required],
      definition: ["", Validators.required],
      target: [0, Validators.required],
      currentValue: [0, Validators.required],
      reportingPeriod: ["MONTHLY", Validators.required]
    });
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    this.notif.listKPIs().subscribe({
      next: (l) => {
        this.kpis = l || [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load KPIs";
      }
    });
  }
  openCreate() {
    this.showCreate = true;
    this.error = "";
    this.success = "";
    this.createForm.reset({ name: "", definition: "", target: 0, currentValue: 0, reportingPeriod: "MONTHLY" });
  }
  submitCreate() {
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    const v = this.createForm.value;
    this.notif.createKPI({
      name: v.name,
      definition: v.definition,
      target: Number(v.target),
      currentValue: Number(v.currentValue),
      reportingPeriod: v.reportingPeriod
    }).subscribe({
      next: () => {
        this.saving = false;
        this.showCreate = false;
        this.success = "KPI created";
        this.load();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Create failed";
      }
    });
  }
  cancel() {
    this.showCreate = false;
    this.error = "";
    this.success = "";
  }
  progress(k) {
    if (!k.target || k.target === 0)
      return 0;
    return Math.min(100, Math.round(k.currentValue / k.target * 100));
  }
  static {
    this.\u0275fac = function AdminKpisComponent_Factory(t) {
      return new (t || _AdminKpisComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminKpisComponent, selectors: [["app-admin-kpis"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 11, vars: 7, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], ["class", "btn btn-success", 3, "click", 4, "ngIf"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "alert alert-success py-2 small", 4, "ngIf"], ["class", "card shadow-sm mb-3", 4, "ngIf"], [1, "row", "g-3"], ["class", "col-12 text-muted", 4, "ngIf"], ["class", "col-md-4", 4, "ngFor", "ngForOf"], [1, "btn", "btn-success", 3, "click"], [1, "bi", "bi-plus-circle"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-success", "py-2", "small"], [1, "card", "shadow-sm", "mb-3"], [1, "card-body"], [1, "card-title"], [1, "bi", "bi-speedometer2", "text-success"], [3, "ngSubmit", "formGroup"], [1, "row", "g-2"], [1, "col-md-3"], [1, "form-label"], ["formControlName", "name", "placeholder", "e.g. On-time delivery", 1, "form-control"], [1, "col-md-5"], ["formControlName", "definition", "placeholder", "% of deliveries arriving within SLA", 1, "form-control"], [1, "col-md-2"], ["type", "number", "formControlName", "target", "step", "0.1", 1, "form-control"], ["type", "number", "formControlName", "currentValue", "step", "0.1", 1, "form-control"], [1, "row", "g-2", "mt-1"], ["formControlName", "reportingPeriod", 1, "form-select"], ["value", "DAILY"], ["value", "WEEKLY"], ["value", "MONTHLY"], ["value", "QUARTERLY"], [1, "mt-3"], [1, "btn", "btn-primary", "me-2", 3, "disabled"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], [1, "col-12", "text-muted"], [1, "bi", "bi-arrow-clockwise"], [1, "col-md-4"], [1, "card", "shadow-sm", "h-100"], [1, "card-title", "mb-1"], [1, "text-muted"], [1, "text-muted", "small", "mb-2"], [1, "d-flex", "justify-content-between", "align-items-baseline"], [1, "h4", "mb-0"], [1, "progress", "mt-2", 2, "height", "6px"], [1, "progress-bar", "bg-success"]], template: function AdminKpisComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "KPIs");
        \u0275\u0275elementEnd();
        \u0275\u0275template(3, AdminKpisComponent_button_3_Template, 3, 0, "button", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, AdminKpisComponent_div_4_Template, 2, 1, "div", 3)(5, AdminKpisComponent_div_5_Template, 2, 1, "div", 4)(6, AdminKpisComponent_div_6_Template, 41, 3, "div", 5);
        \u0275\u0275elementStart(7, "div", 6);
        \u0275\u0275template(8, AdminKpisComponent_div_8_Template, 3, 0, "div", 7)(9, AdminKpisComponent_div_9_Template, 2, 0, "div", 7)(10, AdminKpisComponent_div_10_Template, 18, 8, "div", 8);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", !ctx.showCreate);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.success);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.showCreate);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.kpis.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.kpis);
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminKpisComponent, { className: "AdminKpisComponent", filePath: "src\\app\\features\\admin\\kpis\\kpis.component.ts", lineNumber: 13 });
})();
export {
  AdminKpisComponent
};
//# sourceMappingURL=chunk-32FLSCZ6.js.map
