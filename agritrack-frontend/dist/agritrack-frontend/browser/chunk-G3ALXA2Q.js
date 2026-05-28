import {
  DeliveryService
} from "./chunk-DX3BKLT6.js";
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
import "./chunk-UNDL5YA3.js";
import {
  CommonModule,
  DatePipe,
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

// src/app/features/buyer/receipts/buyer-receipts.component.ts
function BuyerReceiptsComponent_div_9_Template(rf, ctx) {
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
function BuyerReceiptsComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 6)(2, "h5", 14);
    \u0275\u0275element(3, "i", 15);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "dl", 16)(6, "dt", 17);
    \u0275\u0275text(7, "Manifest");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "dd", 18);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "dt", 17);
    \u0275\u0275text(11, "Buyer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "dd", 18);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "dt", 17);
    \u0275\u0275text(15, "Received By");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "dd", 18);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "dt", 17);
    \u0275\u0275text(19, "POD Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "dd", 18);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "dt", 17);
    \u0275\u0275text(23, "POD URI");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "dd", 18)(25, "code");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "dt", 17);
    \u0275\u0275text(28, "Received At");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "dd", 18);
    \u0275\u0275text(30);
    \u0275\u0275pipe(31, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "dt", 17);
    \u0275\u0275text(33, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "dd", 18)(35, "span", 19);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Proof of Receipt #", ctx_r0.selected.receiptId, "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("#", ctx_r0.selected.manifestId, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", ctx_r0.selected.buyerName, " (#", ctx_r0.selected.buyerId, ")");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.selected.receivedBy);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.selected.podType);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.selected.podUri);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(31, 9, ctx_r0.selected.receivedAt, "medium"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.selected.status);
  }
}
var BuyerReceiptsComponent = class _BuyerReceiptsComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.delivery = inject(DeliveryService);
    this.loading = false;
    this.error = "";
    this.success = "";
    this.selected = null;
    this.lookupForm = this.fb.group({
      receiptId: [0, [Validators.required, Validators.min(1)]]
    });
  }
  lookup() {
    if (this.lookupForm.invalid) {
      this.lookupForm.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.error = "";
    this.success = "";
    this.selected = null;
    this.delivery.getProofOfReceipt(Number(this.lookupForm.value.receiptId)).subscribe({
      next: (r) => {
        this.selected = r;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.status === 404 ? `No POR found with id ${this.lookupForm.value.receiptId}` : err?.error?.message || "Lookup failed";
      }
    });
  }
  static {
    this.\u0275fac = function BuyerReceiptsComponent_Factory(t) {
      return new (t || _BuyerReceiptsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BuyerReceiptsComponent, selectors: [["app-buyer-receipts"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 20, vars: 5, consts: [[1, "mb-3"], [1, "page-title", "mb-0"], [1, "alert", "alert-info", "py-2", "small"], [1, "bi", "bi-info-circle"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], [1, "card", "shadow-sm", "mb-3"], [1, "card-body"], [1, "d-flex", "gap-2", "align-items-end", 3, "ngSubmit", "formGroup"], [1, "form-label"], ["type", "number", "formControlName", "receiptId", "min", "1", 1, "form-control"], [1, "btn", "btn-primary", 3, "disabled"], ["class", "card shadow-sm", 4, "ngIf"], [1, "alert", "alert-danger", "py-2", "small"], [1, "card", "shadow-sm"], [1, "card-title"], [1, "bi", "bi-receipt", "text-success"], [1, "row", "mb-0"], [1, "col-sm-3"], [1, "col-sm-9"], [1, "badge", "bg-success"]], template: function BuyerReceiptsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "My Proof of Receipt");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(3, "div", 2);
        \u0275\u0275element(4, "i", 3);
        \u0275\u0275text(5, " Look up a Proof of Receipt by its ");
        \u0275\u0275elementStart(6, "strong");
        \u0275\u0275text(7, "POR ID");
        \u0275\u0275elementEnd();
        \u0275\u0275text(8, " (provided by the driver at handover). The backend doesn't currently support listing PORs by buyer.\n");
        \u0275\u0275elementEnd();
        \u0275\u0275template(9, BuyerReceiptsComponent_div_9_Template, 2, 1, "div", 4);
        \u0275\u0275elementStart(10, "div", 5)(11, "div", 6)(12, "form", 7);
        \u0275\u0275listener("ngSubmit", function BuyerReceiptsComponent_Template_form_ngSubmit_12_listener() {
          return ctx.lookup();
        });
        \u0275\u0275elementStart(13, "div")(14, "label", 8);
        \u0275\u0275text(15, "POR ID");
        \u0275\u0275elementEnd();
        \u0275\u0275element(16, "input", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "button", 10);
        \u0275\u0275text(18);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275template(19, BuyerReceiptsComponent_div_19_Template, 37, 12, "div", 11);
      }
      if (rf & 2) {
        \u0275\u0275advance(9);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance(3);
        \u0275\u0275property("formGroup", ctx.lookupForm);
        \u0275\u0275advance(5);
        \u0275\u0275property("disabled", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx.loading ? "Looking up..." : "Look up");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.selected);
      }
    }, dependencies: [CommonModule, NgIf, DatePipe, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BuyerReceiptsComponent, { className: "BuyerReceiptsComponent", filePath: "src\\app\\features\\buyer\\receipts\\buyer-receipts.component.ts", lineNumber: 13 });
})();
export {
  BuyerReceiptsComponent
};
//# sourceMappingURL=chunk-G3ALXA2Q.js.map
