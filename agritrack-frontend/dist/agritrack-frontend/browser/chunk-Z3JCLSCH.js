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

// src/app/features/inspector/certificates/certificates.component.ts
function CertificatesComponent_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275listener("click", function CertificatesComponent_button_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openCreate());
    });
    \u0275\u0275element(1, "i", 11);
    \u0275\u0275text(2, " Issue Certificate ");
    \u0275\u0275elementEnd();
  }
}
function CertificatesComponent_div_4_Template(rf, ctx) {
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
function CertificatesComponent_div_5_Template(rf, ctx) {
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
function CertificatesComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 7)(2, "h5", 15);
    \u0275\u0275element(3, "i", 16);
    \u0275\u0275text(4, " Issue Compliance Certificate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 17);
    \u0275\u0275listener("ngSubmit", function CertificatesComponent_div_6_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitCreate());
    });
    \u0275\u0275elementStart(6, "div", 18)(7, "div", 19)(8, "label", 20);
    \u0275\u0275text(9, "Consignment ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 22)(12, "label", 20);
    \u0275\u0275text(13, "Issued By");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 24)(16, "label", 20);
    \u0275\u0275text(17, "File URI / Reference");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "input", 25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 26)(20, "button", 27);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 28);
    \u0275\u0275listener("click", function CertificatesComponent_div_6_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275text(23, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r1.createForm);
    \u0275\u0275advance(15);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.saving ? "Issuing..." : "Issue Certificate");
  }
}
function CertificatesComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275element(1, "i", 30);
    \u0275\u0275text(2, " Loading...");
    \u0275\u0275elementEnd();
  }
}
function CertificatesComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275text(1, "No certificates issued yet.");
    \u0275\u0275elementEnd();
  }
}
function CertificatesComponent_div_11_tr_19_Template(rf, ctx) {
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
    \u0275\u0275elementStart(9, "td")(10, "small", 29);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td")(14, "code");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "td")(17, "span", 34);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const c_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", c_r4.certId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", c_r4.consignmentId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r4.produceType || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r4.issuedBy);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(12, 8, c_r4.issuedAt, "short"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(c_r4.fileUri);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.certBadge(c_r4.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r4.status);
  }
}
function CertificatesComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "table", 32)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Cert ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Consignment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Produce");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Issued By");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Issued At");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "File");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Status");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "tbody");
    \u0275\u0275template(19, CertificatesComponent_div_11_tr_19_Template, 19, 11, "tr", 33);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(19);
    \u0275\u0275property("ngForOf", ctx_r1.certs);
  }
}
var CertificatesComponent = class _CertificatesComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.inspection = inject(InspectionService);
    this.auth = inject(AuthService);
    this.user = this.auth.currentUser();
    this.certs = [];
    this.loading = false;
    this.saving = false;
    this.error = "";
    this.success = "";
    this.showCreate = false;
    this.createForm = this.fb.group({
      consignmentId: [0, [Validators.required, Validators.min(1)]],
      issuedBy: ["", Validators.required],
      fileUri: ["", Validators.required]
    });
  }
  ngOnInit() {
    if (this.user)
      this.createForm.patchValue({ issuedBy: this.user.name });
    this.load();
  }
  load() {
    this.loading = true;
    this.inspection.listCertificates().subscribe({
      next: (list) => {
        this.certs = list || [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load certificates";
      }
    });
  }
  openCreate() {
    this.showCreate = true;
    this.error = "";
    this.success = "";
    this.createForm.reset({ consignmentId: 0, issuedBy: this.user?.name || "", fileUri: "" });
  }
  submitCreate() {
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    const v = this.createForm.value;
    this.inspection.createCertificate({
      consignmentId: Number(v.consignmentId),
      issuedBy: v.issuedBy,
      fileUri: v.fileUri
    }).subscribe({
      next: () => {
        this.saving = false;
        this.showCreate = false;
        this.success = "Certificate issued";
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
  certBadge(s) {
    switch ((s || "").toUpperCase()) {
      case "ACTIVE":
        return "bg-success";
      case "EXPIRED":
        return "bg-warning text-dark";
      case "REVOKED":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  }
  static {
    this.\u0275fac = function CertificatesComponent_Factory(t) {
      return new (t || _CertificatesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CertificatesComponent, selectors: [["app-certificates"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 12, vars: 7, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], ["class", "btn btn-success", 3, "click", 4, "ngIf"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "alert alert-success py-2 small", 4, "ngIf"], ["class", "card shadow-sm mb-3", 4, "ngIf"], [1, "card", "shadow-sm"], [1, "card-body"], ["class", "text-muted", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "btn", "btn-success", 3, "click"], [1, "bi", "bi-plus-circle"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-success", "py-2", "small"], [1, "card", "shadow-sm", "mb-3"], [1, "card-title"], [1, "bi", "bi-patch-check", "text-success"], [3, "ngSubmit", "formGroup"], [1, "row", "g-2"], [1, "col-md-3"], [1, "form-label"], ["type", "number", "formControlName", "consignmentId", "min", "1", 1, "form-control"], [1, "col-md-4"], ["formControlName", "issuedBy", "placeholder", "Inspector or agency name", 1, "form-control"], [1, "col-md-5"], ["formControlName", "fileUri", "placeholder", "e.g. cert://consignment-12-2026.pdf", 1, "form-control"], [1, "mt-3"], [1, "btn", "btn-primary", "me-2", 3, "disabled"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], [1, "text-muted"], [1, "bi", "bi-arrow-clockwise"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle"], [4, "ngFor", "ngForOf"], [1, "badge", 3, "ngClass"]], template: function CertificatesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "Compliance Certificates");
        \u0275\u0275elementEnd();
        \u0275\u0275template(3, CertificatesComponent_button_3_Template, 3, 0, "button", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, CertificatesComponent_div_4_Template, 2, 1, "div", 3)(5, CertificatesComponent_div_5_Template, 2, 1, "div", 4)(6, CertificatesComponent_div_6_Template, 24, 3, "div", 5);
        \u0275\u0275elementStart(7, "div", 6)(8, "div", 7);
        \u0275\u0275template(9, CertificatesComponent_div_9_Template, 3, 0, "div", 8)(10, CertificatesComponent_div_10_Template, 2, 0, "div", 8)(11, CertificatesComponent_div_11_Template, 20, 1, "div", 9);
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
        \u0275\u0275property("ngIf", !ctx.loading && ctx.certs.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.certs.length > 0);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DatePipe, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CertificatesComponent, { className: "CertificatesComponent", filePath: "src\\app\\features\\inspector\\certificates\\certificates.component.ts", lineNumber: 14 });
})();
export {
  CertificatesComponent
};
//# sourceMappingURL=chunk-Z3JCLSCH.js.map
