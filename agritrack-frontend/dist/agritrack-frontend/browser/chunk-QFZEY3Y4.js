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
  NgSelectOption,
  NumberValueAccessor,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-27HURNB2.js";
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

// src/app/features/inspector/inspections/inspections.component.ts
function InspectionsComponent_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275listener("click", function InspectionsComponent_button_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openCreate());
    });
    \u0275\u0275element(1, "i", 11);
    \u0275\u0275text(2, " New Inspection ");
    \u0275\u0275elementEnd();
  }
}
function InspectionsComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error);
  }
}
function InspectionsComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.success);
  }
}
function InspectionsComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 7)(2, "h5", 15);
    \u0275\u0275element(3, "i", 16);
    \u0275\u0275text(4, " New Inspection");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 17);
    \u0275\u0275listener("ngSubmit", function InspectionsComponent_div_6_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitCreate());
    });
    \u0275\u0275elementStart(6, "div", 18)(7, "div", 19)(8, "label", 20);
    \u0275\u0275text(9, "Consignment ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 19)(12, "label", 20);
    \u0275\u0275text(13, "Condition Rating");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "select", 22)(15, "option", 23);
    \u0275\u0275text(16, "EXCELLENT");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "option", 24);
    \u0275\u0275text(18, "GOOD");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "option", 25);
    \u0275\u0275text(20, "FAIR");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "option", 26);
    \u0275\u0275text(22, "POOR");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 27)(24, "label", 20);
    \u0275\u0275text(25, "Findings");
    \u0275\u0275elementEnd();
    \u0275\u0275element(26, "input", 28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 29)(28, "button", 30);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "button", 31);
    \u0275\u0275listener("click", function InspectionsComponent_div_6_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275text(31, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r1.createForm);
    \u0275\u0275advance(23);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.saving ? "Saving..." : "Save Inspection");
  }
}
function InspectionsComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275element(1, "i", 33);
    \u0275\u0275text(2, " Loading inspections...");
    \u0275\u0275elementEnd();
  }
}
function InspectionsComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275text(1, "No inspections recorded yet.");
    \u0275\u0275elementEnd();
  }
}
function InspectionsComponent_div_11_tr_21_Template(rf, ctx) {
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
    \u0275\u0275elementStart(7, "td")(8, "span", 37);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td")(11, "small");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td")(14, "small");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "td")(17, "small", 32);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "td")(21, "span", 38);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const i_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", i_r4.inspectionId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", i_r4.consignmentId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(i_r4.produceType || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.ratingBadge(i_r4.conditionRating));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(i_r4.conditionRating);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(i_r4.findings);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(i_r4.inspectorName || i_r4.inspectorId);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(19, 9, i_r4.performedAt, "short"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(i_r4.status);
  }
}
function InspectionsComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34)(1, "table", 35)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Consignment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Produce");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Rating");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Findings");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Inspector");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Performed At");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th");
    \u0275\u0275text(19, "Status");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "tbody");
    \u0275\u0275template(21, InspectionsComponent_div_11_tr_21_Template, 23, 12, "tr", 36);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(21);
    \u0275\u0275property("ngForOf", ctx_r1.inspections);
  }
}
var InspectionsComponent = class _InspectionsComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.inspection = inject(InspectionService);
    this.auth = inject(AuthService);
    this.user = this.auth.currentUser();
    this.inspections = [];
    this.loading = false;
    this.saving = false;
    this.error = "";
    this.success = "";
    this.showCreate = false;
    this.createForm = this.fb.group({
      consignmentId: [0, [Validators.required, Validators.min(1)]],
      conditionRating: ["GOOD", Validators.required],
      findings: ["", Validators.required]
    });
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    this.inspection.listInspections().subscribe({
      next: (list) => {
        this.inspections = list || [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load inspections";
      }
    });
  }
  openCreate() {
    this.showCreate = true;
    this.error = "";
    this.success = "";
    this.createForm.reset({ consignmentId: 0, conditionRating: "GOOD", findings: "" });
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
    this.inspection.createInspection({
      consignmentId: Number(v.consignmentId),
      inspectorId: this.user.userId,
      conditionRating: v.conditionRating,
      findings: v.findings
    }).subscribe({
      next: () => {
        this.saving = false;
        this.showCreate = false;
        this.success = "Inspection recorded";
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
  ratingBadge(r) {
    switch ((r || "").toUpperCase()) {
      case "EXCELLENT":
        return "bg-success";
      case "GOOD":
        return "bg-info text-dark";
      case "FAIR":
        return "bg-warning text-dark";
      case "POOR":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  }
  static {
    this.\u0275fac = function InspectionsComponent_Factory(t) {
      return new (t || _InspectionsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InspectionsComponent, selectors: [["app-inspections"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 12, vars: 7, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], ["class", "btn btn-success", 3, "click", 4, "ngIf"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "alert alert-success py-2 small", 4, "ngIf"], ["class", "card shadow-sm mb-3", 4, "ngIf"], [1, "card", "shadow-sm"], [1, "card-body"], ["class", "text-muted", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "btn", "btn-success", 3, "click"], [1, "bi", "bi-plus-circle"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-success", "py-2", "small"], [1, "card", "shadow-sm", "mb-3"], [1, "card-title"], [1, "bi", "bi-search", "text-success"], [3, "ngSubmit", "formGroup"], [1, "row", "g-2"], [1, "col-md-3"], [1, "form-label"], ["type", "number", "formControlName", "consignmentId", "min", "1", 1, "form-control"], ["formControlName", "conditionRating", 1, "form-select"], ["value", "EXCELLENT"], ["value", "GOOD"], ["value", "FAIR"], ["value", "POOR"], [1, "col-md-6"], ["formControlName", "findings", "placeholder", "e.g. minor bruising on outer layer", 1, "form-control"], [1, "mt-3"], [1, "btn", "btn-primary", "me-2", 3, "disabled"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], [1, "text-muted"], [1, "bi", "bi-arrow-clockwise"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle"], [4, "ngFor", "ngForOf"], [1, "badge", 3, "ngClass"], [1, "badge", "bg-secondary"]], template: function InspectionsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "Quality Inspections");
        \u0275\u0275elementEnd();
        \u0275\u0275template(3, InspectionsComponent_button_3_Template, 3, 0, "button", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, InspectionsComponent_div_4_Template, 2, 1, "div", 3)(5, InspectionsComponent_div_5_Template, 2, 1, "div", 4)(6, InspectionsComponent_div_6_Template, 32, 3, "div", 5);
        \u0275\u0275elementStart(7, "div", 6)(8, "div", 7);
        \u0275\u0275template(9, InspectionsComponent_div_9_Template, 3, 0, "div", 8)(10, InspectionsComponent_div_10_Template, 2, 0, "div", 8)(11, InspectionsComponent_div_11_Template, 22, 1, "div", 9);
        \u0275\u0275elementEnd()();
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
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.inspections.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.inspections.length > 0);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DatePipe, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InspectionsComponent, { className: "InspectionsComponent", filePath: "src\\app\\features\\inspector\\inspections\\inspections.component.ts", lineNumber: 14 });
})();
export {
  InspectionsComponent
};
//# sourceMappingURL=chunk-QFZEY3Y4.js.map
