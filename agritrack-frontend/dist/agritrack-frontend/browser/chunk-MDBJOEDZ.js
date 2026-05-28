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
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-QYBCP5YR.js";

// src/app/features/driver/manifests/manifests.component.ts
var _c0 = () => [];
function ManifestsComponent_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function ManifestsComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.success);
  }
}
function ManifestsComponent_div_20_option_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r3 = ctx.$implicit;
    \u0275\u0275property("value", s_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r3);
  }
}
function ManifestsComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "div", 11)(2, "h5", 17);
    \u0275\u0275element(3, "i", 18);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 19);
    \u0275\u0275listener("ngSubmit", function ManifestsComponent_div_20_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.submitStatus());
    });
    \u0275\u0275elementStart(6, "div", 20)(7, "div", 21)(8, "label", 22);
    \u0275\u0275text(9, "New Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "select", 23);
    \u0275\u0275template(11, ManifestsComponent_div_20_option_11_Template, 2, 2, "option", 24);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 25)(13, "button", 26);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 27);
    \u0275\u0275listener("click", function ManifestsComponent_div_20_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancel());
    });
    \u0275\u0275text(16, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Update Status \u2014 Manifest #", ctx_r0.editingId, "");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r0.statusForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r0.manifestStatuses);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.saving ? "Updating..." : "Update Status");
  }
}
function ManifestsComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "div", 11)(2, "h5", 17);
    \u0275\u0275element(3, "i", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 30);
    \u0275\u0275text(6, "Submitting this will mark the manifest as DELIVERED automatically.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "form", 19);
    \u0275\u0275listener("ngSubmit", function ManifestsComponent_div_21_Template_form_ngSubmit_7_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.submitPod());
    });
    \u0275\u0275elementStart(8, "div", 20)(9, "div", 31)(10, "label", 22);
    \u0275\u0275text(11, "Buyer ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "input", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 31)(14, "label", 22);
    \u0275\u0275text(15, "Received By (name)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "input", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 31)(18, "label", 22);
    \u0275\u0275text(19, "POD Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "select", 34)(21, "option", 35);
    \u0275\u0275text(22, "SIGNATURE");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "option", 36);
    \u0275\u0275text(24, "PHOTO");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 31)(26, "label", 22);
    \u0275\u0275text(27, "POD URI / Reference");
    \u0275\u0275elementEnd();
    \u0275\u0275element(28, "input", 37);
    \u0275\u0275elementStart(29, "small", 38);
    \u0275\u0275text(30, "Path to uploaded signature/photo, or any unique reference.");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(31, "div", 25)(32, "button", 39);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "button", 27);
    \u0275\u0275listener("click", function ManifestsComponent_div_21_Template_button_click_34_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancel());
    });
    \u0275\u0275text(35, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Capture Proof of Receipt \u2014 Manifest #", ctx_r0.editingId, "");
    \u0275\u0275advance(3);
    \u0275\u0275property("formGroup", ctx_r0.podForm);
    \u0275\u0275advance(25);
    \u0275\u0275property("disabled", ctx_r0.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.saving ? "Capturing..." : "Capture POR & Mark Delivered");
  }
}
function ManifestsComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 40)(1, "div", 11)(2, "h5", 41);
    \u0275\u0275element(3, "i", 42);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "dl", 43)(6, "dt", 44);
    \u0275\u0275text(7, "Manifest");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "dd", 45);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "dt", 44);
    \u0275\u0275text(11, "Buyer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "dd", 45);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "dt", 44);
    \u0275\u0275text(15, "Received By");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "dd", 45);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "dt", 44);
    \u0275\u0275text(19, "POD Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "dd", 45);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "dt", 44);
    \u0275\u0275text(23, "POD URI");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "dd", 45)(25, "code");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "dt", 44);
    \u0275\u0275text(28, "Received At");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "dd", 45);
    \u0275\u0275text(30);
    \u0275\u0275pipe(31, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "button", 46);
    \u0275\u0275listener("click", function ManifestsComponent_div_22_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancel());
    });
    \u0275\u0275text(33, "Done");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Proof of Receipt #", ctx_r0.selectedReceipt.receiptId, " captured");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("#", ctx_r0.selectedReceipt.manifestId, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", ctx_r0.selectedReceipt.buyerName, " (#", ctx_r0.selectedReceipt.buyerId, ")");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.selectedReceipt.receivedBy);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.selectedReceipt.podType);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.selectedReceipt.podUri);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(31, 8, ctx_r0.selectedReceipt.receivedAt, "medium"));
  }
}
function ManifestsComponent_div_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275element(1, "i", 3);
    \u0275\u0275text(2, " Loading manifests...");
    \u0275\u0275elementEnd();
  }
}
function ManifestsComponent_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275text(1, "No manifests assigned yet.");
    \u0275\u0275elementEnd();
  }
}
function ManifestsComponent_div_27_tr_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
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
    \u0275\u0275elementStart(11, "td")(12, "span", 51);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td")(15, "small", 38);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td", 49)(19, "button", 52);
    \u0275\u0275listener("click", function ManifestsComponent_div_27_tr_19_Template_button_click_19_listener() {
      const m_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openStatus(m_r7));
    });
    \u0275\u0275element(20, "i", 53);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 54);
    \u0275\u0275listener("click", function ManifestsComponent_div_27_tr_19_Template_button_click_21_listener() {
      const m_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openPod(m_r7));
    });
    \u0275\u0275element(22, "i", 55);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const m_r7 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", m_r7.manifestId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Route #", m_r7.routeId, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(m_r7.vehicleRegNumber);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((m_r7.consignmentIds || \u0275\u0275pureFunction0(11, _c0)).join(", ") || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.manifestBadge(m_r7.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r7.status);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(17, 8, m_r7.createdAt, "short"));
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", m_r7.status === "DELIVERED" || m_r7.status === "CLOSED");
  }
}
function ManifestsComponent_div_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47)(1, "table", 48)(2, "thead")(3, "tr")(4, "th");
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
    \u0275\u0275text(13, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Created");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 49);
    \u0275\u0275text(17, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "tbody");
    \u0275\u0275template(19, ManifestsComponent_div_27_tr_19_Template, 23, 12, "tr", 50);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(19);
    \u0275\u0275property("ngForOf", ctx_r0.manifests);
  }
}
var ManifestsComponent = class _ManifestsComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.delivery = inject(DeliveryService);
    this.auth = inject(AuthService);
    this.user = this.auth.currentUser();
    this.manifests = [];
    this.selectedReceipt = null;
    this.loading = false;
    this.saving = false;
    this.error = "";
    this.success = "";
    this.mode = "none";
    this.editingId = null;
    this.statusForm = this.fb.group({
      status: ["ISSUED", Validators.required]
    });
    this.manifestStatuses = ["DRAFT", "ISSUED", "IN_TRANSIT", "DELIVERED", "CLOSED"];
    this.podForm = this.fb.group({
      buyerId: [0, [Validators.required, Validators.min(1)]],
      receivedBy: ["", Validators.required],
      podType: ["SIGNATURE", Validators.required],
      podUri: ["", Validators.required]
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
  openStatus(m) {
    this.mode = "status";
    this.editingId = m.manifestId;
    this.error = "";
    this.success = "";
    const next = m.status === "DRAFT" ? "ISSUED" : m.status === "ISSUED" ? "IN_TRANSIT" : m.status === "IN_TRANSIT" ? "DELIVERED" : m.status;
    this.statusForm.patchValue({ status: next });
  }
  submitStatus() {
    if (this.editingId == null)
      return;
    this.saving = true;
    this.delivery.updateManifestStatus(this.editingId, { status: this.statusForm.value.status }).subscribe({
      next: () => {
        this.saving = false;
        this.mode = "none";
        this.success = "Manifest status updated";
        this.load();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Update failed";
      }
    });
  }
  openPod(m) {
    this.mode = "pod";
    this.editingId = m.manifestId;
    this.error = "";
    this.success = "";
    this.selectedReceipt = null;
    this.podForm.reset({ buyerId: 0, receivedBy: "", podType: "SIGNATURE", podUri: "" });
  }
  submitPod() {
    if (this.editingId == null)
      return;
    if (this.podForm.invalid) {
      this.podForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    const v = this.podForm.value;
    this.delivery.createProofOfReceipt(this.editingId, {
      buyerId: Number(v.buyerId),
      receivedBy: v.receivedBy,
      podType: v.podType,
      podUri: v.podUri
    }).subscribe({
      next: (r) => {
        this.saving = false;
        this.selectedReceipt = r;
        this.success = "Proof of receipt captured";
        this.mode = "pod-view";
        this.delivery.updateManifestStatus(this.editingId, { status: "DELIVERED" }).subscribe({
          next: () => this.load(),
          error: () => this.load()
        });
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "POR creation failed";
      }
    });
  }
  cancel() {
    this.mode = "none";
    this.editingId = null;
    this.error = "";
    this.success = "";
    this.selectedReceipt = null;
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
  static {
    this.\u0275fac = function ManifestsComponent_Factory(t) {
      return new (t || _ManifestsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ManifestsComponent, selectors: [["app-manifests"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 28, vars: 9, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], [1, "btn", "btn-outline-primary", "btn-sm", 3, "click", "disabled"], [1, "bi", "bi-arrow-clockwise"], [1, "alert", "alert-info", "py-2", "small"], [1, "bi", "bi-info-circle"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "alert alert-success py-2 small", 4, "ngIf"], ["class", "card shadow-sm mb-3", 4, "ngIf"], ["class", "card shadow-sm mb-3 border-success", 4, "ngIf"], [1, "card", "shadow-sm"], [1, "card-body"], ["class", "text-muted", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-success", "py-2", "small"], [1, "card", "shadow-sm", "mb-3"], [1, "card-title"], [1, "bi", "bi-arrow-repeat", "text-primary"], [3, "ngSubmit", "formGroup"], [1, "row", "g-2"], [1, "col-md-4"], [1, "form-label"], ["formControlName", "status", 1, "form-select"], [3, "value", 4, "ngFor", "ngForOf"], [1, "mt-3"], [1, "btn", "btn-primary", "me-2", 3, "disabled"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], [3, "value"], [1, "bi", "bi-pen", "text-success"], [1, "text-muted", "small"], [1, "col-md-3"], ["type", "number", "formControlName", "buyerId", "min", "1", 1, "form-control"], ["formControlName", "receivedBy", "placeholder", "Recipient name", 1, "form-control"], ["formControlName", "podType", 1, "form-select"], ["value", "SIGNATURE"], ["value", "PHOTO"], ["formControlName", "podUri", "placeholder", "e.g. signature://manifest-12-2026", 1, "form-control"], [1, "text-muted"], [1, "btn", "btn-success", "me-2", 3, "disabled"], [1, "card", "shadow-sm", "mb-3", "border-success"], [1, "card-title", "text-success"], [1, "bi", "bi-check-circle-fill"], [1, "row", "mb-0"], [1, "col-sm-3"], [1, "col-sm-9"], [1, "btn", "btn-outline-secondary", "mt-3", 3, "click"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle"], [1, "text-end"], [4, "ngFor", "ngForOf"], [1, "badge", 3, "ngClass"], ["title", "Update status", 1, "btn", "btn-sm", "btn-outline-primary", "me-1", 3, "click"], [1, "bi", "bi-arrow-repeat"], ["title", "Capture POR", 1, "btn", "btn-sm", "btn-outline-success", 3, "click", "disabled"], [1, "bi", "bi-pen"]], template: function ManifestsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "My Delivery Manifests");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "button", 2);
        \u0275\u0275listener("click", function ManifestsComponent_Template_button_click_3_listener() {
          return ctx.load();
        });
        \u0275\u0275element(4, "i", 3);
        \u0275\u0275text(5, " Refresh ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 4);
        \u0275\u0275element(7, "i", 5);
        \u0275\u0275text(8, " Manifests are created by the ");
        \u0275\u0275elementStart(9, "strong");
        \u0275\u0275text(10, "Dispatcher");
        \u0275\u0275elementEnd();
        \u0275\u0275text(11, ". Pick one up, update the status as you progress (");
        \u0275\u0275elementStart(12, "em");
        \u0275\u0275text(13, "IN_TRANSIT");
        \u0275\u0275elementEnd();
        \u0275\u0275text(14, "), and capture ");
        \u0275\u0275elementStart(15, "strong");
        \u0275\u0275text(16, "Proof of Receipt");
        \u0275\u0275elementEnd();
        \u0275\u0275text(17, " at the buyer's location. The buyer then confirms the delivery on their side.\n");
        \u0275\u0275elementEnd();
        \u0275\u0275template(18, ManifestsComponent_div_18_Template, 2, 1, "div", 6)(19, ManifestsComponent_div_19_Template, 2, 1, "div", 7)(20, ManifestsComponent_div_20_Template, 17, 5, "div", 8)(21, ManifestsComponent_div_21_Template, 36, 4, "div", 8)(22, ManifestsComponent_div_22_Template, 34, 11, "div", 9);
        \u0275\u0275elementStart(23, "div", 10)(24, "div", 11);
        \u0275\u0275template(25, ManifestsComponent_div_25_Template, 3, 0, "div", 12)(26, ManifestsComponent_div_26_Template, 2, 0, "div", 12)(27, ManifestsComponent_div_27_Template, 20, 1, "div", 13);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", ctx.loading);
        \u0275\u0275advance(15);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.success);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode === "status");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode === "pod");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode === "pod-view" && ctx.selectedReceipt);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.manifests.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.manifests.length > 0);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DatePipe, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ManifestsComponent, { className: "ManifestsComponent", filePath: "src\\app\\features\\driver\\manifests\\manifests.component.ts", lineNumber: 18 });
})();
export {
  ManifestsComponent
};
//# sourceMappingURL=chunk-MDBJOEDZ.js.map
