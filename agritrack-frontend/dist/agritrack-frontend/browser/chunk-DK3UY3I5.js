import {
  ConsignmentService
} from "./chunk-4SCQPHS4.js";
import {
  FarmerService
} from "./chunk-F7XGY2JV.js";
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
  NgForOf,
  NgIf,
  inject,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassProp,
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

// src/app/features/farmer/receipts/receipts.component.ts
function ReceiptsComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function ReceiptsComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.success);
  }
}
function ReceiptsComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275element(1, "i", 15);
    \u0275\u0275text(2, " Loading...");
    \u0275\u0275elementEnd();
  }
}
function ReceiptsComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1, "No consignments to receipt.");
    \u0275\u0275elementEnd();
  }
}
function ReceiptsComponent_table_13_tr_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td")(6, "small");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td", 17)(9, "button", 19);
    \u0275\u0275listener("click", function ReceiptsComponent_table_13_tr_12_Template_button_click_9_listener() {
      const c_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.view(c_r3));
    });
    \u0275\u0275element(10, "i", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 21);
    \u0275\u0275listener("click", function ReceiptsComponent_table_13_tr_12_Template_button_click_11_listener() {
      const c_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openCreate(c_r3));
    });
    \u0275\u0275element(12, "i", 22);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const c_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("table-active", ctx_r0.selectedConsignmentId === c_r3.consignmentId);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", c_r3.consignmentId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r3.produceType);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r3.status);
  }
}
function ReceiptsComponent_table_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 16)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Produce");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th", 17);
    \u0275\u0275text(10, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "tbody");
    \u0275\u0275template(12, ReceiptsComponent_table_13_tr_12_Template, 13, 5, "tr", 18);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275property("ngForOf", ctx_r0.consignments);
  }
}
function ReceiptsComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "h5", 23);
    \u0275\u0275element(3, "i", 24);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "dl", 25)(6, "dt", 26);
    \u0275\u0275text(7, "Consignment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "dd", 27);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "dt", 26);
    \u0275\u0275text(11, "Received Quantity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "dd", 27);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "dt", 26);
    \u0275\u0275text(15, "Received By");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "dd", 27);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "dt", 26);
    \u0275\u0275text(19, "Received At");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "dd", 27);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "date");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Intake Receipt #", ctx_r0.selectedReceipt.receiptId, "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("#", ctx_r0.selectedReceipt.consignmentId, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r0.selectedReceipt.receivedQuantityKg, " Kg");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.selectedReceipt.receivedBy);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(22, 5, ctx_r0.selectedReceipt.receivedAt, "medium"));
  }
}
function ReceiptsComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "h5", 23);
    \u0275\u0275element(3, "i", 28);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 29);
    \u0275\u0275listener("ngSubmit", function ReceiptsComponent_div_16_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.submitCreate());
    });
    \u0275\u0275elementStart(6, "div", 30)(7, "label", 31);
    \u0275\u0275text(8, "Received Quantity (Kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "input", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 30)(11, "label", 31);
    \u0275\u0275text(12, "Received At");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "input", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 34);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 35);
    \u0275\u0275listener("click", function ReceiptsComponent_div_16_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancel());
    });
    \u0275\u0275text(17, "Cancel");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Generate Receipt \u2014 #", ctx_r0.creatingForId, "");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r0.createForm);
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", ctx_r0.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.saving ? "Saving..." : "Create receipt");
  }
}
function ReceiptsComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 36);
    \u0275\u0275element(2, "i", 37);
    \u0275\u0275text(3, " Pick a consignment on the left to view or generate its intake receipt. ");
    \u0275\u0275elementEnd()();
  }
}
var ReceiptsComponent = class _ReceiptsComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.consignmentService = inject(ConsignmentService);
    this.farmerService = inject(FarmerService);
    this.auth = inject(AuthService);
    this.user = this.auth.currentUser();
    this.farmer = null;
    this.consignments = [];
    this.loading = false;
    this.saving = false;
    this.error = "";
    this.success = "";
    this.selectedConsignmentId = null;
    this.selectedReceipt = null;
    this.creatingForId = null;
    this.createForm = this.fb.group({
      receivedQuantityKg: [0, [Validators.required, Validators.min(0.1)]],
      receivedAt: [(/* @__PURE__ */ new Date()).toISOString().slice(0, 16), Validators.required]
    });
  }
  ngOnInit() {
    this.farmerService.me().subscribe({
      next: (f) => {
        this.farmer = f;
        this.loadList();
      },
      error: () => this.loadList()
    });
  }
  loadList() {
    this.loading = true;
    this.consignmentService.list().subscribe({
      next: (list) => {
        this.consignments = this.farmer ? list.filter((c) => c.farmerId === this.farmer.farmerId) : list;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load consignments";
      }
    });
  }
  view(c) {
    this.error = "";
    this.success = "";
    this.selectedConsignmentId = c.consignmentId;
    this.creatingForId = null;
    this.selectedReceipt = null;
    this.consignmentService.getIntakeReceipt(c.consignmentId).subscribe({
      next: (r) => {
        this.selectedReceipt = r;
      },
      error: (err) => {
        if (err?.status === 404) {
          this.error = `No intake receipt yet for consignment #${c.consignmentId}. Click "Generate" to create one.`;
        } else {
          this.error = err?.error?.message || "Failed to load receipt";
        }
      }
    });
  }
  openCreate(c) {
    this.error = "";
    this.success = "";
    this.creatingForId = c.consignmentId;
    this.selectedConsignmentId = c.consignmentId;
    this.selectedReceipt = null;
    this.createForm.reset({
      receivedQuantityKg: c.quantityKg,
      receivedAt: (/* @__PURE__ */ new Date()).toISOString().slice(0, 16)
    });
  }
  submitCreate() {
    if (this.creatingForId == null || !this.user)
      return;
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    const v = this.createForm.value;
    this.consignmentService.createIntakeReceipt(this.creatingForId, {
      receivedQuantityKg: Number(v.receivedQuantityKg),
      receivedBy: this.user.userId,
      // Backend stores LocalDateTime (no TZ). Send raw datetime-local string.
      receivedAt: v.receivedAt && v.receivedAt.length === 16 ? `${v.receivedAt}:00` : v.receivedAt || ""
    }).subscribe({
      next: (r) => {
        this.saving = false;
        this.selectedReceipt = r;
        this.success = "Intake receipt created";
        this.creatingForId = null;
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Create failed";
      }
    });
  }
  cancel() {
    this.creatingForId = null;
    this.error = "";
    this.success = "";
  }
  static {
    this.\u0275fac = function ReceiptsComponent_Factory(t) {
      return new (t || _ReceiptsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReceiptsComponent, selectors: [["app-receipts"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 18, vars: 8, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "alert alert-success py-2 small", 4, "ngIf"], [1, "row", "g-3"], [1, "col-md-6"], [1, "card", "shadow-sm"], [1, "card-body"], [1, "text-muted", "text-uppercase", "small"], ["class", "text-muted", 4, "ngIf"], ["class", "table table-sm table-hover align-middle", 4, "ngIf"], ["class", "card shadow-sm", 4, "ngIf"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-success", "py-2", "small"], [1, "text-muted"], [1, "bi", "bi-arrow-clockwise"], [1, "table", "table-sm", "table-hover", "align-middle"], [1, "text-end"], [3, "table-active", 4, "ngFor", "ngForOf"], ["title", "View", 1, "btn", "btn-sm", "btn-outline-primary", "me-1", 3, "click"], [1, "bi", "bi-eye"], ["title", "Generate receipt", 1, "btn", "btn-sm", "btn-outline-success", 3, "click"], [1, "bi", "bi-plus-circle"], [1, "card-title"], [1, "bi", "bi-receipt", "text-success"], [1, "row", "mb-0"], [1, "col-sm-5"], [1, "col-sm-7"], [1, "bi", "bi-plus-circle", "text-success"], [3, "ngSubmit", "formGroup"], [1, "mb-3"], [1, "form-label"], ["type", "number", "formControlName", "receivedQuantityKg", "min", "0.1", "step", "0.1", 1, "form-control"], ["type", "datetime-local", "formControlName", "receivedAt", 1, "form-control"], [1, "btn", "btn-primary", "me-2", 3, "disabled"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], [1, "card-body", "text-muted"], [1, "bi", "bi-info-circle"]], template: function ReceiptsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "Intake Receipts");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(3, ReceiptsComponent_div_3_Template, 2, 1, "div", 2)(4, ReceiptsComponent_div_4_Template, 2, 1, "div", 3);
        \u0275\u0275elementStart(5, "div", 4)(6, "div", 5)(7, "div", 6)(8, "div", 7)(9, "h6", 8);
        \u0275\u0275text(10, "My Consignments");
        \u0275\u0275elementEnd();
        \u0275\u0275template(11, ReceiptsComponent_div_11_Template, 3, 0, "div", 9)(12, ReceiptsComponent_div_12_Template, 2, 0, "div", 9)(13, ReceiptsComponent_table_13_Template, 13, 1, "table", 10);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(14, "div", 5);
        \u0275\u0275template(15, ReceiptsComponent_div_15_Template, 23, 8, "div", 11)(16, ReceiptsComponent_div_16_Template, 18, 4, "div", 11)(17, ReceiptsComponent_div_17_Template, 4, 0, "div", 11);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.success);
        \u0275\u0275advance(7);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.consignments.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.consignments.length > 0);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.selectedReceipt);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.creatingForId !== null);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.selectedReceipt && ctx.creatingForId === null);
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, DatePipe, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReceiptsComponent, { className: "ReceiptsComponent", filePath: "src\\app\\features\\farmer\\receipts\\receipts.component.ts", lineNumber: 16 });
})();
export {
  ReceiptsComponent
};
//# sourceMappingURL=chunk-DK3UY3I5.js.map
