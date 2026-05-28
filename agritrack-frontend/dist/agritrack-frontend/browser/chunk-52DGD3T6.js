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
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-EZ2KDHHB.js";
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
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QYBCP5YR.js";

// src/app/features/auth/reset-password/reset-password.component.ts
function ResetPasswordComponent_div_13_Template(rf, ctx) {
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
function ResetPasswordComponent_div_14_Template(rf, ctx) {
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
var ResetPasswordComponent = class _ResetPasswordComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.auth = inject(AuthService);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.loading = false;
    this.error = "";
    this.success = "";
    this.form = this.fb.group({
      token: [this.route.snapshot.queryParamMap.get("token") || "", Validators.required],
      newPassword: ["", [Validators.required, Validators.minLength(4)]]
    });
  }
  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.error = "";
    this.success = "";
    this.auth.resetPassword(this.form.value).subscribe({
      next: () => {
        this.loading = false;
        this.success = "Password reset. Redirecting to login...";
        setTimeout(() => this.router.navigate(["/login"]), 1200);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Reset failed";
      }
    });
  }
  static {
    this.\u0275fac = function ResetPasswordComponent_Factory(t) {
      return new (t || _ResetPasswordComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ResetPasswordComponent, selectors: [["app-reset-password"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 20, vars: 5, consts: [[1, "auth-bg"], [1, "auth-card"], [1, "text-center"], [3, "ngSubmit", "formGroup"], [1, "mb-3"], [1, "form-label"], ["type", "text", "formControlName", "token", 1, "form-control"], ["type", "password", "formControlName", "newPassword", 1, "form-control"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "alert alert-success py-2 small", 4, "ngIf"], [1, "btn", "btn-primary", "w-100", 3, "disabled"], [1, "text-center", "mt-3", "small"], ["routerLink", "/login"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-success", "py-2", "small"]], template: function ResetPasswordComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
        \u0275\u0275text(3, "Reset Password");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "form", 3);
        \u0275\u0275listener("ngSubmit", function ResetPasswordComponent_Template_form_ngSubmit_4_listener() {
          return ctx.submit();
        });
        \u0275\u0275elementStart(5, "div", 4)(6, "label", 5);
        \u0275\u0275text(7, "Reset Token");
        \u0275\u0275elementEnd();
        \u0275\u0275element(8, "input", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "div", 4)(10, "label", 5);
        \u0275\u0275text(11, "New Password");
        \u0275\u0275elementEnd();
        \u0275\u0275element(12, "input", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275template(13, ResetPasswordComponent_div_13_Template, 2, 1, "div", 8)(14, ResetPasswordComponent_div_14_Template, 2, 1, "div", 9);
        \u0275\u0275elementStart(15, "button", 10);
        \u0275\u0275text(16);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "div", 11)(18, "a", 12);
        \u0275\u0275text(19, "Back to login");
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(9);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.success);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.loading ? "Resetting..." : "Reset password", " ");
      }
    }, dependencies: [CommonModule, NgIf, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ResetPasswordComponent, { className: "ResetPasswordComponent", filePath: "src\\app\\features\\auth\\reset-password\\reset-password.component.ts", lineNumber: 13 });
})();
export {
  ResetPasswordComponent
};
//# sourceMappingURL=chunk-52DGD3T6.js.map
