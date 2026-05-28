import {
  DeliveryService
} from "./chunk-DX3BKLT6.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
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
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QYBCP5YR.js";

// src/app/features/buyer/manifests/buyer-manifests.component.ts
var _c0 = () => [];
function BuyerManifestsComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function BuyerManifestsComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.success);
  }
}
function BuyerManifestsComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 10)(2, "h5", 16);
    \u0275\u0275element(3, "i", 17);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 18);
    \u0275\u0275listener("ngSubmit", function BuyerManifestsComponent_div_17_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.submitConfirm());
    });
    \u0275\u0275elementStart(6, "div", 19)(7, "div", 20)(8, "label", 21);
    \u0275\u0275text(9, "Confirmation Notes");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 23)(12, "button", 24);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 25);
    \u0275\u0275listener("click", function BuyerManifestsComponent_div_17_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancel());
    });
    \u0275\u0275text(15, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Confirm Delivery \u2014 Manifest #", ctx_r0.editingId, "");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r0.confirmForm);
    \u0275\u0275advance(7);
    \u0275\u0275property("disabled", ctx_r0.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.saving ? "Confirming..." : "Confirm Receipt");
  }
}
function BuyerManifestsComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275element(1, "i", 3);
    \u0275\u0275text(2, " Loading manifests...");
    \u0275\u0275elementEnd();
  }
}
function BuyerManifestsComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275text(1, "No manifests yet.");
    \u0275\u0275elementEnd();
  }
}
function BuyerManifestsComponent_div_22_tr_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td")(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td")(9, "small");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "td")(12, "small", 26);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td")(16, "span", 31);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td", 29)(19, "button", 32);
    \u0275\u0275listener("click", function BuyerManifestsComponent_div_22_tr_19_Template_button_click_19_listener() {
      const m_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openConfirm(m_r4));
    });
    \u0275\u0275element(20, "i", 33);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const m_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", m_r4.manifestId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Route #", m_r4.routeId, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(m_r4.vehicleRegNumber);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((m_r4.consignmentIds || \u0275\u0275pureFunction0(11, _c0)).join(", ") || "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(14, 8, m_r4.createdAt, "short"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r0.manifestBadge(m_r4.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r4.status);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r0.canConfirm(m_r4.status));
  }
}
function BuyerManifestsComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "table", 28)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Route");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Vehicle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Consignments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Created");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 29);
    \u0275\u0275text(17, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "tbody");
    \u0275\u0275template(19, BuyerManifestsComponent_div_22_tr_19_Template, 21, 12, "tr", 30);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(19);
    \u0275\u0275property("ngForOf", ctx_r0.manifests);
  }
}
var BuyerManifestsComponent = class _BuyerManifestsComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.delivery = inject(DeliveryService);
    this.auth = inject(AuthService);
    this.user = this.auth.currentUser();
    this.manifests = [];
    this.selectedReceipt = null;
    this.loading = false;
    this.saving = false;
    this.loadingPor = false;
    this.error = "";
    this.success = "";
    this.mode = "none";
    this.editingId = null;
    this.confirmForm = this.fb.group({
      confirmationNotes: ["", Validators.required]
    });
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    this.delivery.listManifests().subscribe({
      next: (list) => {
        this.manifests = list || [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load manifests";
      }
    });
  }
  viewPor(m) {
    this.error = "";
    this.success = "";
    this.selectedReceipt = null;
    this.loadingPor = true;
    this.loadingPor = false;
  }
  openConfirm(m) {
    this.mode = "confirm";
    this.editingId = m.manifestId;
    this.error = "";
    this.success = "";
    this.confirmForm.reset({ confirmationNotes: "" });
  }
  submitConfirm() {
    if (this.editingId == null || !this.user)
      return;
    if (this.confirmForm.invalid) {
      this.confirmForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.delivery.confirmDelivery(this.editingId, {
      confirmedBy: this.user.name,
      confirmationNotes: this.confirmForm.value.confirmationNotes
    }).subscribe({
      next: () => {
        this.saving = false;
        this.mode = "none";
        this.success = "Delivery confirmed";
        this.load();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Confirm failed";
      }
    });
  }
  cancel() {
    this.mode = "none";
    this.editingId = null;
    this.error = "";
    this.success = "";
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
        return "bg-success";
      case "CLOSED":
        return "bg-dark";
      default:
        return "bg-secondary";
    }
  }
  canConfirm(s) {
    return (s || "").toUpperCase() === "DELIVERED";
  }
  static {
    this.\u0275fac = function BuyerManifestsComponent_Factory(t) {
      return new (t || _BuyerManifestsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BuyerManifestsComponent, selectors: [["app-buyer-manifests"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 23, vars: 7, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], [1, "btn", "btn-outline-primary", "btn-sm", 3, "click", "disabled"], [1, "bi", "bi-arrow-clockwise"], [1, "alert", "alert-info", "py-2", "small"], [1, "bi", "bi-info-circle"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "alert alert-success py-2 small", 4, "ngIf"], ["class", "card shadow-sm mb-3", 4, "ngIf"], [1, "card", "shadow-sm"], [1, "card-body"], ["class", "text-muted", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-success", "py-2", "small"], [1, "card", "shadow-sm", "mb-3"], [1, "card-title"], [1, "bi", "bi-check2-circle", "text-success"], [3, "ngSubmit", "formGroup"], [1, "row", "g-2"], [1, "col-12"], [1, "form-label"], ["formControlName", "confirmationNotes", "placeholder", "e.g. All boxes intact, signed off by warehouse", 1, "form-control"], [1, "mt-3"], [1, "btn", "btn-success", "me-2", 3, "disabled"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], [1, "text-muted"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle"], [1, "text-end"], [4, "ngFor", "ngForOf"], [1, "badge", 3, "ngClass"], ["title", "Confirm receipt", 1, "btn", "btn-sm", "btn-outline-success", 3, "click", "disabled"], [1, "bi", "bi-check2-circle"]], template: function BuyerManifestsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "Incoming Delivery Manifests");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "button", 2);
        \u0275\u0275listener("click", function BuyerManifestsComponent_Template_button_click_3_listener() {
          return ctx.load();
        });
        \u0275\u0275element(4, "i", 3);
        \u0275\u0275text(5, " Refresh ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 4);
        \u0275\u0275element(7, "i", 5);
        \u0275\u0275text(8, " As Buyer, you receive deliveries from drivers. Once a manifest's status reads ");
        \u0275\u0275elementStart(9, "strong");
        \u0275\u0275text(10, "DELIVERED");
        \u0275\u0275elementEnd();
        \u0275\u0275text(11, ", you can ");
        \u0275\u0275elementStart(12, "strong");
        \u0275\u0275text(13, "Confirm Receipt");
        \u0275\u0275elementEnd();
        \u0275\u0275text(14, " on your end to close the loop.\n");
        \u0275\u0275elementEnd();
        \u0275\u0275template(15, BuyerManifestsComponent_div_15_Template, 2, 1, "div", 6)(16, BuyerManifestsComponent_div_16_Template, 2, 1, "div", 7)(17, BuyerManifestsComponent_div_17_Template, 16, 4, "div", 8);
        \u0275\u0275elementStart(18, "div", 9)(19, "div", 10);
        \u0275\u0275template(20, BuyerManifestsComponent_div_20_Template, 3, 0, "div", 11)(21, BuyerManifestsComponent_div_21_Template, 2, 0, "div", 11)(22, BuyerManifestsComponent_div_22_Template, 20, 1, "div", 12);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", ctx.loading);
        \u0275\u0275advance(12);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.success);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode === "confirm");
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.manifests.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.manifests.length > 0);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DatePipe, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BuyerManifestsComponent, { className: "BuyerManifestsComponent", filePath: "src\\app\\features\\buyer\\manifests\\buyer-manifests.component.ts", lineNumber: 18 });
})();
export {
  BuyerManifestsComponent
};
//# sourceMappingURL=chunk-RM4WJ6IS.js.map
