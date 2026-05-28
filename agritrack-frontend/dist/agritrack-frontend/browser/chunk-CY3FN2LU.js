import {
  InspectionService
} from "./chunk-66Q6XDRG.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NumberValueAccessor,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-27HURNB2.js";
import {
  AuthService
} from "./chunk-VM3XSDZY.js";
import "./chunk-UNDL5YA3.js";
import "./chunk-DZZWG5BW.js";
import {
  CommonModule,
  DatePipe,
  DecimalPipe,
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
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QYBCP5YR.js";

// src/app/features/inspector/spoilage/spoilage.component.ts
function SpoilageComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "small", 13);
    \u0275\u0275text(2, "Total spoiled");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "strong", 14);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(5, 1, ctx_r0.totalSpoiledKg, "1.0-1"), " kg");
  }
}
function SpoilageComponent_button_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 15);
    \u0275\u0275listener("click", function SpoilageComponent_button_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openCreate());
    });
    \u0275\u0275element(1, "i", 16);
    \u0275\u0275text(2, " Record Spoilage ");
    \u0275\u0275elementEnd();
  }
}
function SpoilageComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function SpoilageComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.success);
  }
}
function SpoilageComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 9)(2, "h5", 20);
    \u0275\u0275element(3, "i", 21);
    \u0275\u0275text(4, " Record Spoilage");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 22);
    \u0275\u0275text(6, "Submitting will automatically mark the consignment status as ");
    \u0275\u0275elementStart(7, "strong");
    \u0275\u0275text(8, "SPOILED");
    \u0275\u0275elementEnd();
    \u0275\u0275text(9, ".");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "form", 23);
    \u0275\u0275listener("ngSubmit", function SpoilageComponent_div_8_Template_form_ngSubmit_10_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.submitCreate());
    });
    \u0275\u0275elementStart(11, "div", 24)(12, "div", 25)(13, "label", 26);
    \u0275\u0275text(14, "Consignment ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(15, "input", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 25)(17, "label", 26);
    \u0275\u0275text(18, "Quantity (Kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "input", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 29)(21, "label", 26);
    \u0275\u0275text(22, "Reason");
    \u0275\u0275elementEnd();
    \u0275\u0275element(23, "input", 30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 31)(25, "button", 32);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "button", 33);
    \u0275\u0275listener("click", function SpoilageComponent_div_8_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancel());
    });
    \u0275\u0275text(28, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275property("formGroup", ctx_r0.createForm);
    \u0275\u0275advance(15);
    \u0275\u0275property("disabled", ctx_r0.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.saving ? "Recording..." : "Record Spoilage");
  }
}
function SpoilageComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275element(1, "i", 35);
    \u0275\u0275text(2, " Loading...");
    \u0275\u0275elementEnd();
  }
}
function SpoilageComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275text(1, "No spoilage records yet.");
    \u0275\u0275elementEnd();
  }
}
function SpoilageComponent_div_13_tr_19_Template(rf, ctx) {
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
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td")(10, "small");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td")(13, "small");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td")(16, "small", 34);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "date");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const r_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", r_r4.spoilageId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", r_r4.consignmentId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r4.produceType || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", r_r4.quantityKg, " kg");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r4.reason);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r4.inspectorName || r_r4.inspectorId || "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(18, 7, r_r4.recordedAt, "short"));
  }
}
function SpoilageComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36)(1, "table", 37)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Consignment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Produce");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Quantity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Reason");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Inspector");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Recorded At");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "tbody");
    \u0275\u0275template(19, SpoilageComponent_div_13_tr_19_Template, 19, 10, "tr", 38);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(19);
    \u0275\u0275property("ngForOf", ctx_r0.records);
  }
}
var SpoilageComponent = class _SpoilageComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.inspection = inject(InspectionService);
    this.auth = inject(AuthService);
    this.user = this.auth.currentUser();
    this.records = [];
    this.loading = false;
    this.saving = false;
    this.error = "";
    this.success = "";
    this.showCreate = false;
    this.createForm = this.fb.group({
      consignmentId: [0, [Validators.required, Validators.min(1)]],
      quantityKg: [0, [Validators.required, Validators.min(0.1)]],
      reason: ["", Validators.required]
    });
  }
  ngOnInit() {
    this.load();
  }
  get totalSpoiledKg() {
    return this.records.reduce((s, r) => s + (Number(r.quantityKg) || 0), 0);
  }
  load() {
    this.loading = true;
    this.inspection.listSpoilage().subscribe({
      next: (list) => {
        this.records = list || [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load spoilage records";
      }
    });
  }
  openCreate() {
    this.showCreate = true;
    this.error = "";
    this.success = "";
    this.createForm.reset({ consignmentId: 0, quantityKg: 0, reason: "" });
  }
  submitCreate() {
    if (!this.user)
      return;
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    const v = this.createForm.value;
    this.inspection.createSpoilage({
      consignmentId: Number(v.consignmentId),
      quantityKg: Number(v.quantityKg),
      reason: v.reason,
      inspectorId: this.user.userId
    }).subscribe({
      next: () => {
        this.saving = false;
        this.showCreate = false;
        this.success = "Spoilage recorded (consignment auto-marked SPOILED)";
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
  static {
    this.\u0275fac = function SpoilageComponent_Factory(t) {
      return new (t || _SpoilageComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SpoilageComponent, selectors: [["app-spoilage"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 14, vars: 8, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], [1, "d-flex", "gap-3", "align-items-center"], ["class", "text-end", 4, "ngIf"], ["class", "btn btn-success", 3, "click", 4, "ngIf"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "alert alert-success py-2 small", 4, "ngIf"], ["class", "card shadow-sm mb-3", 4, "ngIf"], [1, "card", "shadow-sm"], [1, "card-body"], ["class", "text-muted", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "text-end"], [1, "text-muted", "d-block"], [1, "text-danger"], [1, "btn", "btn-success", 3, "click"], [1, "bi", "bi-plus-circle"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-success", "py-2", "small"], [1, "card", "shadow-sm", "mb-3"], [1, "card-title"], [1, "bi", "bi-x-octagon", "text-danger"], [1, "text-muted", "small"], [3, "ngSubmit", "formGroup"], [1, "row", "g-2"], [1, "col-md-3"], [1, "form-label"], ["type", "number", "formControlName", "consignmentId", "min", "1", 1, "form-control"], ["type", "number", "formControlName", "quantityKg", "min", "0.1", "step", "0.1", 1, "form-control"], [1, "col-md-6"], ["formControlName", "reason", "placeholder", "e.g. temperature breach in transit", 1, "form-control"], [1, "mt-3"], [1, "btn", "btn-danger", "me-2", 3, "disabled"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], [1, "text-muted"], [1, "bi", "bi-arrow-clockwise"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle"], [4, "ngFor", "ngForOf"]], template: function SpoilageComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "Spoilage Records");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 2);
        \u0275\u0275template(4, SpoilageComponent_div_4_Template, 6, 4, "div", 3)(5, SpoilageComponent_button_5_Template, 3, 0, "button", 4);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(6, SpoilageComponent_div_6_Template, 2, 1, "div", 5)(7, SpoilageComponent_div_7_Template, 2, 1, "div", 6)(8, SpoilageComponent_div_8_Template, 29, 3, "div", 7);
        \u0275\u0275elementStart(9, "div", 8)(10, "div", 9);
        \u0275\u0275template(11, SpoilageComponent_div_11_Template, 3, 0, "div", 10)(12, SpoilageComponent_div_12_Template, 2, 0, "div", 10)(13, SpoilageComponent_div_13_Template, 20, 1, "div", 11);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275property("ngIf", ctx.records.length > 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.showCreate);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.success);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.showCreate);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.records.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.records.length > 0);
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, DecimalPipe, DatePipe, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SpoilageComponent, { className: "SpoilageComponent", filePath: "src\\app\\features\\inspector\\spoilage\\spoilage.component.ts", lineNumber: 14 });
})();
export {
  SpoilageComponent
};
//# sourceMappingURL=chunk-CY3FN2LU.js.map
