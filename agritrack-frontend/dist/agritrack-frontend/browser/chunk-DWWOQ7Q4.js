import {
  ROLE_HOME
} from "./chunk-3CXLAAYJ.js";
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
  ɵɵtextInterpolate
} from "./chunk-QYBCP5YR.js";

// src/app/features/auth/login/login.component.ts
function LoginComponent_small_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 33);
    \u0275\u0275element(1, "i", 34);
    \u0275\u0275text(2, " Valid email required ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_small_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 33);
    \u0275\u0275element(1, "i", 34);
    \u0275\u0275text(2, " Password required (min 4 characters) ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275element(1, "i", 36);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function LoginComponent_span_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 37);
    \u0275\u0275text(2, " Sign In ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_span_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 38);
    \u0275\u0275text(2, " Signing in... ");
    \u0275\u0275elementEnd();
  }
}
var LoginComponent = class _LoginComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.auth = inject(AuthService);
    this.router = inject(Router);
    this.loading = false;
    this.error = "";
    this.form = this.fb.group({
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required, Validators.minLength(4)]]
    });
  }
  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.error = "";
    this.auth.login(this.form.value).subscribe({
      next: (data) => {
        this.loading = false;
        this.router.navigate([ROLE_HOME[data.role]]);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Invalid email or password";
      }
    });
  }
  static {
    this.\u0275fac = function LoginComponent_Factory(t) {
      return new (t || _LoginComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 56, vars: 7, consts: [[1, "auth-page"], [1, "auth-brand-panel"], [1, "auth-brand-content"], [1, "auth-brand-logo"], [1, "bi", "bi-tree-fill"], [1, "auth-brand-title"], [1, "auth-brand-tagline"], [1, "auth-brand-decor", "decor-1"], [1, "auth-brand-decor", "decor-2"], [1, "auth-form-panel"], [1, "auth-card-modern"], [1, "auth-mobile-logo"], [1, "auth-logo-circle"], [1, "auth-form-header"], [1, "auth-form", 3, "ngSubmit", "formGroup"], [1, "form-group-modern"], [1, "form-label"], [1, "input-with-icon"], [1, "bi", "bi-envelope"], ["type", "email", "formControlName", "email", "placeholder", "you@example.com", "autocomplete", "email", 1, "form-control"], ["class", "form-error", 4, "ngIf"], [1, "bi", "bi-lock"], ["type", "password", "formControlName", "password", "placeholder", "Enter your password", "autocomplete", "current-password", 1, "form-control"], [1, "form-options"], ["routerLink", "/forgot-password", 1, "auth-link"], ["class", "auth-alert", 4, "ngIf"], ["type", "submit", 1, "btn-auth-primary", 3, "disabled"], [4, "ngIf"], [1, "auth-divider"], ["routerLink", "/register", 1, "btn-auth-secondary"], [1, "bi", "bi-person-plus"], [1, "auth-footer-note"], [1, "bi", "bi-shield-lock"], [1, "form-error"], [1, "bi", "bi-exclamation-circle"], [1, "auth-alert"], [1, "bi", "bi-exclamation-triangle-fill"], [1, "bi", "bi-box-arrow-in-right"], [1, "bi", "bi-arrow-clockwise", "spin"]], template: function LoginComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
        \u0275\u0275element(4, "i", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 5);
        \u0275\u0275text(6, "AgriTrack");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 6);
        \u0275\u0275text(8, " From Farm to Cold Store, Tracked End-to-End ");
        \u0275\u0275elementEnd()();
        \u0275\u0275element(9, "div", 7)(10, "div", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "div", 9)(12, "div", 10)(13, "div", 11)(14, "div", 12);
        \u0275\u0275element(15, "i", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "h2");
        \u0275\u0275text(17, "AgriTrack");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "p");
        \u0275\u0275text(19, "Farm Produce Logistics & Cold Chain");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "div", 13)(21, "h2");
        \u0275\u0275text(22, "Welcome Back \u{1F44B}");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "p");
        \u0275\u0275text(24, "Sign in");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(25, "form", 14);
        \u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_25_listener() {
          return ctx.submit();
        });
        \u0275\u0275elementStart(26, "div", 15)(27, "label", 16);
        \u0275\u0275text(28, "Email Address");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "div", 17);
        \u0275\u0275element(30, "i", 18)(31, "input", 19);
        \u0275\u0275elementEnd();
        \u0275\u0275template(32, LoginComponent_small_32_Template, 3, 0, "small", 20);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "div", 15)(34, "label", 16);
        \u0275\u0275text(35, "Password");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "div", 17);
        \u0275\u0275element(37, "i", 21)(38, "input", 22);
        \u0275\u0275elementEnd();
        \u0275\u0275template(39, LoginComponent_small_39_Template, 3, 0, "small", 20);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(40, "div", 23)(41, "a", 24);
        \u0275\u0275text(42, "Forgot password?");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(43, LoginComponent_div_43_Template, 4, 1, "div", 25);
        \u0275\u0275elementStart(44, "button", 26);
        \u0275\u0275template(45, LoginComponent_span_45_Template, 3, 0, "span", 27)(46, LoginComponent_span_46_Template, 3, 0, "span", 27);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(47, "div", 28)(48, "span");
        \u0275\u0275text(49, "New to AgriTrack?");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(50, "a", 29);
        \u0275\u0275element(51, "i", 30);
        \u0275\u0275text(52, " Create a New Account ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(53, "div", 31);
        \u0275\u0275element(54, "i", 32);
        \u0275\u0275text(55, " Secured by AgriTrack \xB7 End-to-end encrypted ");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(25);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(7);
        \u0275\u0275property("ngIf", ctx.form.controls.email.touched && ctx.form.controls.email.invalid);
        \u0275\u0275advance(7);
        \u0275\u0275property("ngIf", ctx.form.controls.password.touched && ctx.form.controls.password.invalid);
        \u0275\u0275advance(4);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loading);
      }
    }, dependencies: [CommonModule, NgIf, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], styles: ['\n\n.auth-page[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: flex;\n  background: #F4F7F5;\n}\n.auth-brand-panel[_ngcontent-%COMP%] {\n  flex: 1;\n  background:\n    linear-gradient(\n      135deg,\n      #1B4332 0%,\n      #2D6A4F 55%,\n      #52B788 100%);\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 3rem;\n  position: relative;\n  overflow: hidden;\n}\n.auth-brand-content[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 2;\n  text-align: center;\n  max-width: 420px;\n}\n.auth-brand-logo[_ngcontent-%COMP%] {\n  width: 96px;\n  height: 96px;\n  background:\n    linear-gradient(\n      135deg,\n      #95D5B2 0%,\n      #52B788 100%);\n  border-radius: 24px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 3rem;\n  color: #fff;\n  margin-bottom: 1.75rem;\n  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.28);\n}\n.auth-brand-title[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 800;\n  letter-spacing: -0.5px;\n  margin: 0 0 0.75rem;\n  color: #fff;\n}\n.auth-brand-tagline[_ngcontent-%COMP%] {\n  font-size: 1.15rem;\n  color: rgba(255, 255, 255, 0.85);\n  margin: 0;\n  font-weight: 400;\n  line-height: 1.5;\n}\n.auth-brand-decor[_ngcontent-%COMP%] {\n  position: absolute;\n  border-radius: 50%;\n  filter: blur(50px);\n  z-index: 1;\n}\n.decor-1[_ngcontent-%COMP%] {\n  width: 320px;\n  height: 320px;\n  background: rgba(149, 213, 178, 0.25);\n  top: -100px;\n  right: -80px;\n}\n.decor-2[_ngcontent-%COMP%] {\n  width: 260px;\n  height: 260px;\n  background: rgba(216, 166, 87, 0.18);\n  bottom: -80px;\n  left: -60px;\n}\n.auth-form-panel[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 2.5rem 1.5rem;\n  background: #F4F7F5;\n}\n.auth-card-modern[_ngcontent-%COMP%] {\n  background: #fff;\n  width: 100%;\n  max-width: 440px;\n  padding: 2.5rem 2.25rem;\n  border-radius: 18px;\n  box-shadow: 0 20px 50px rgba(27, 67, 50, 0.08);\n  border: 1px solid #E5E9E7;\n}\n.auth-mobile-logo[_ngcontent-%COMP%] {\n  display: none;\n  text-align: center;\n  margin-bottom: 1.5rem;\n}\n.auth-logo-circle[_ngcontent-%COMP%] {\n  width: 60px;\n  height: 60px;\n  background:\n    linear-gradient(\n      135deg,\n      #2D6A4F 0%,\n      #52B788 100%);\n  border-radius: 16px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.7rem;\n  color: #fff;\n  margin-bottom: 0.6rem;\n  box-shadow: 0 8px 20px rgba(45, 106, 79, 0.25);\n}\n.auth-mobile-logo[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #1B4332;\n  font-weight: 700;\n  margin: 0;\n}\n.auth-mobile-logo[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #6B7C74;\n  font-size: 0.85rem;\n  margin: 0;\n}\n.auth-form-header[_ngcontent-%COMP%] {\n  margin-bottom: 1.75rem;\n}\n.auth-form-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.7rem;\n  font-weight: 700;\n  color: #1B4332;\n  margin: 0 0 0.4rem;\n}\n.auth-form-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #6B7C74;\n  font-size: 0.92rem;\n  margin: 0;\n}\n.auth-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.1rem;\n}\n.form-group-modern[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.form-group-modern[_ngcontent-%COMP%]   .form-label[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #1B4332;\n  margin-bottom: 0.45rem;\n}\n.input-with-icon[_ngcontent-%COMP%] {\n  position: relative;\n}\n.input-with-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0.95rem;\n  top: 50%;\n  transform: translateY(-50%);\n  color: #6B7C74;\n  font-size: 1.05rem;\n  pointer-events: none;\n  transition: color 0.2s ease;\n}\n.input-with-icon[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {\n  padding-left: 2.7rem !important;\n  height: 46px;\n  border: 1.5px solid #E5E9E7;\n  border-radius: 10px;\n  background: #FAFBFA;\n  font-size: 0.95rem;\n}\n.input-with-icon[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]:focus {\n  background: #fff;\n  border-color: #52B788;\n  box-shadow: 0 0 0 4px rgba(82, 183, 136, 0.12);\n}\n.input-with-icon[_ngcontent-%COMP%]:focus-within   i[_ngcontent-%COMP%] {\n  color: #2D6A4F;\n}\n.form-error[_ngcontent-%COMP%] {\n  color: #C0392B;\n  font-size: 0.78rem;\n  margin-top: 0.4rem;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n}\n.form-options[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  margin-top: -0.4rem;\n}\n.auth-link[_ngcontent-%COMP%] {\n  color: #2D6A4F;\n  font-size: 0.85rem;\n  font-weight: 500;\n  text-decoration: none;\n  transition: color 0.2s ease;\n}\n.auth-link[_ngcontent-%COMP%]:hover {\n  color: #52B788;\n  text-decoration: underline;\n}\n.auth-alert[_ngcontent-%COMP%] {\n  background: #FDECEA;\n  border: 1px solid rgba(192, 57, 43, 0.2);\n  color: #C0392B;\n  padding: 0.7rem 0.9rem;\n  border-radius: 10px;\n  font-size: 0.85rem;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.auth-alert[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  flex-shrink: 0;\n}\n.btn-auth-primary[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #2D6A4F 0%,\n      #52B788 100%);\n  color: #fff;\n  border: none;\n  height: 48px;\n  border-radius: 10px;\n  font-weight: 600;\n  font-size: 0.95rem;\n  cursor: pointer;\n  transition: all 0.25s ease;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.4rem;\n  box-shadow: 0 6px 18px rgba(45, 106, 79, 0.25);\n}\n.btn-auth-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 10px 24px rgba(45, 106, 79, 0.35);\n}\n.btn-auth-primary[_ngcontent-%COMP%]:disabled {\n  opacity: 0.7;\n  cursor: not-allowed;\n}\n.btn-auth-secondary[_ngcontent-%COMP%] {\n  background: #fff;\n  color: #2D6A4F;\n  border: 1.5px solid #52B788;\n  height: 46px;\n  border-radius: 10px;\n  font-weight: 600;\n  font-size: 0.92rem;\n  text-decoration: none;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.4rem;\n  transition: all 0.2s ease;\n}\n.btn-auth-secondary[_ngcontent-%COMP%]:hover {\n  background: #D8F3DC;\n  color: #1B4332;\n  border-color: #2D6A4F;\n}\n.auth-divider[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  margin: 0.4rem 0;\n}\n.auth-divider[_ngcontent-%COMP%]::before, .auth-divider[_ngcontent-%COMP%]::after {\n  content: "";\n  flex: 1;\n  height: 1px;\n  background: #E5E9E7;\n}\n.auth-divider[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #6B7C74;\n  font-size: 0.8rem;\n  font-weight: 500;\n}\n.auth-footer-note[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 1.5rem;\n  color: #6B7C74;\n  font-size: 0.78rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.35rem;\n}\n.auth-footer-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #52B788;\n}\n.spin[_ngcontent-%COMP%] {\n  display: inline-block;\n  animation: _ngcontent-%COMP%_spinIcon 0.9s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spinIcon {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media (max-width: 992px) {\n  .auth-brand-panel[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .auth-mobile-logo[_ngcontent-%COMP%] {\n    display: block;\n  }\n  .auth-form-panel[_ngcontent-%COMP%] {\n    padding: 1.5rem 1rem;\n  }\n}\n@media (max-width: 480px) {\n  .auth-card-modern[_ngcontent-%COMP%] {\n    padding: 1.75rem 1.25rem;\n  }\n  .auth-form-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 1.4rem;\n  }\n}\n/*# sourceMappingURL=login.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src\\app\\features\\auth\\login\\login.component.ts", lineNumber: 15 });
})();
export {
  LoginComponent
};
//# sourceMappingURL=chunk-DWWOQ7Q4.js.map
