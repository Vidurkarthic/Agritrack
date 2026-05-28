import {
  FarmerService
} from "./chunk-F7XGY2JV.js";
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
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QYBCP5YR.js";

// src/app/features/farmer/profile/farmer-profile.component.ts
function FarmerProfileComponent_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Farmer ID: ", ctx_r0.profile.farmerId, "");
  }
}
function FarmerProfileComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "i", 7);
    \u0275\u0275text(2, " Loading...");
    \u0275\u0275elementEnd();
  }
}
function FarmerProfileComponent_div_5_p_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 27);
    \u0275\u0275text(1, " Before you can register consignments, please complete your farmer profile. ");
    \u0275\u0275elementEnd();
  }
}
function FarmerProfileComponent_div_5_div_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function FarmerProfileComponent_div_5_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.success);
  }
}
function FarmerProfileComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 9)(2, "h5", 10);
    \u0275\u0275element(3, "i", 11);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, FarmerProfileComponent_div_5_p_5_Template, 2, 0, "p", 12);
    \u0275\u0275elementStart(6, "form", 13);
    \u0275\u0275listener("ngSubmit", function FarmerProfileComponent_div_5_Template_form_ngSubmit_6_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.save());
    });
    \u0275\u0275elementStart(7, "div", 14)(8, "div", 15)(9, "label", 16);
    \u0275\u0275text(10, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(11, "input", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 15)(13, "label", 16);
    \u0275\u0275text(14, "Contact Email ");
    \u0275\u0275elementStart(15, "span", 18);
    \u0275\u0275text(16, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(17, "input", 19);
    \u0275\u0275elementStart(18, "small", 6);
    \u0275\u0275text(19, "Must match your login email \u2014 used to link this profile to your account.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 20)(21, "label", 16);
    \u0275\u0275text(22, "Farm Location");
    \u0275\u0275elementEnd();
    \u0275\u0275element(23, "input", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 22);
    \u0275\u0275template(25, FarmerProfileComponent_div_5_div_25_Template, 2, 1, "div", 23)(26, FarmerProfileComponent_div_5_div_26_Template, 2, 1, "div", 24);
    \u0275\u0275elementStart(27, "button", 25);
    \u0275\u0275element(28, "i", 26);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r0.profile ? "Update Farmer Profile" : "Create Farmer Profile", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.profile);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r0.form);
    \u0275\u0275advance(19);
    \u0275\u0275property("ngIf", ctx_r0.error);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.success);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.saving);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.saving ? "Saving..." : ctx_r0.profile ? "Update" : "Create", " ");
  }
}
var FarmerProfileComponent = class _FarmerProfileComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.farmerService = inject(FarmerService);
    this.auth = inject(AuthService);
    this.user = this.auth.currentUser();
    this.loading = false;
    this.saving = false;
    this.error = "";
    this.success = "";
    this.profile = null;
    this.form = this.fb.group({
      name: ["", Validators.required],
      contactInfo: ["", Validators.required],
      farmLocation: ["", Validators.required]
    });
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    this.error = "";
    this.farmerService.me().subscribe({
      next: (p) => {
        this.profile = p;
        this.form.patchValue({ name: p.name, contactInfo: p.contactInfo, farmLocation: p.farmLocation });
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        if (err?.status === 404) {
          this.profile = null;
          this.form.patchValue({
            name: this.user?.name ?? "",
            contactInfo: this.user?.email ?? ""
          });
        } else {
          this.error = err?.error?.message || "Failed to load profile";
        }
      }
    });
  }
  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.error = "";
    this.success = "";
    const body = this.form.value;
    const obs = this.profile ? this.farmerService.update(this.profile.farmerId, body) : this.farmerService.register(body);
    obs.subscribe({
      next: (p) => {
        this.saving = false;
        this.profile = p;
        this.success = this.profile ? "Profile updated" : "Profile created";
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Save failed";
      }
    });
  }
  static {
    this.\u0275fac = function FarmerProfileComponent_Factory(t) {
      return new (t || _FarmerProfileComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FarmerProfileComponent, selectors: [["app-farmer-profile"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 6, vars: 3, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], ["class", "badge bg-success", 4, "ngIf"], ["class", "text-muted", 4, "ngIf"], ["class", "card shadow-sm", 4, "ngIf"], [1, "badge", "bg-success"], [1, "text-muted"], [1, "bi", "bi-arrow-clockwise"], [1, "card", "shadow-sm"], [1, "card-body"], [1, "card-title", "mb-3"], [1, "bi", "bi-person-badge", "text-success"], ["class", "text-muted small", 4, "ngIf"], [3, "ngSubmit", "formGroup"], [1, "row", "g-3"], [1, "col-md-6"], [1, "form-label"], ["formControlName", "name", 1, "form-control"], [1, "text-danger"], ["formControlName", "contactInfo", 1, "form-control"], [1, "col-12"], ["formControlName", "farmLocation", 1, "form-control"], [1, "mt-3"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "alert alert-success py-2 small", 4, "ngIf"], [1, "btn", "btn-primary", 3, "disabled"], [1, "bi", "bi-check2"], [1, "text-muted", "small"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-success", "py-2", "small"]], template: function FarmerProfileComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "My Profile");
        \u0275\u0275elementEnd();
        \u0275\u0275template(3, FarmerProfileComponent_span_3_Template, 2, 1, "span", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, FarmerProfileComponent_div_4_Template, 3, 0, "div", 3)(5, FarmerProfileComponent_div_5_Template, 30, 7, "div", 4);
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.profile);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading);
      }
    }, dependencies: [CommonModule, NgIf, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FarmerProfileComponent, { className: "FarmerProfileComponent", filePath: "src\\app\\features\\farmer\\profile\\farmer-profile.component.ts", lineNumber: 14 });
})();
export {
  FarmerProfileComponent
};
//# sourceMappingURL=chunk-LTW4CLYH.js.map
