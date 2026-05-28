import {
  ALL_ROLES
} from "./chunk-3CXLAAYJ.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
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
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-QYBCP5YR.js";

// src/app/features/auth/register/register.component.ts
function RegisterComponent_option_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r1 = ctx.$implicit;
    \u0275\u0275property("value", r_r1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r1);
  }
}
function RegisterComponent_div_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275element(1, "i", 41);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.error);
  }
}
function RegisterComponent_div_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275element(1, "i", 43);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.success);
  }
}
function RegisterComponent_span_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 44);
    \u0275\u0275text(2, " Create My Account ");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_span_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 45);
    \u0275\u0275text(2, " Creating account... ");
    \u0275\u0275elementEnd();
  }
}
var RegisterComponent = class _RegisterComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.auth = inject(AuthService);
    this.router = inject(Router);
    this.roles = ALL_ROLES.filter((r) => r !== "ADMIN");
    this.loading = false;
    this.error = "";
    this.success = "";
    this.form = this.fb.group({
      name: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
      phone: ["", Validators.required],
      password: ["", [Validators.required, Validators.minLength(4)]],
      role: ["FARMER", Validators.required]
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
    this.auth.register(this.form.value).subscribe({
      next: () => {
        this.loading = false;
        this.success = "Account created. Redirecting to login...";
        setTimeout(() => this.router.navigate(["/login"]), 1200);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Registration failed";
      }
    });
  }
  static {
    this.\u0275fac = function RegisterComponent_Factory(t) {
      return new (t || _RegisterComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RegisterComponent, selectors: [["app-register"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 72, vars: 7, consts: [[1, "auth-page"], [1, "auth-brand-panel"], [1, "auth-brand-content"], [1, "auth-brand-logo"], [1, "bi", "bi-tree-fill"], [1, "auth-brand-title"], [1, "auth-brand-tagline"], [1, "auth-brand-decor", "decor-1"], [1, "auth-brand-decor", "decor-2"], [1, "auth-form-panel"], [1, "auth-card-modern", "register-card"], [1, "auth-mobile-logo"], [1, "auth-logo-circle"], [1, "auth-form-header"], [1, "auth-form", 3, "ngSubmit", "formGroup"], [1, "form-group-modern"], [1, "form-label"], [1, "input-with-icon"], [1, "bi", "bi-person"], ["type", "text", "formControlName", "name", "placeholder", "John Doe", "autocomplete", "name", 1, "form-control"], [1, "bi", "bi-envelope"], ["type", "email", "formControlName", "email", "placeholder", "you@example.com", "autocomplete", "email", 1, "form-control"], [1, "form-row"], [1, "bi", "bi-telephone"], ["type", "text", "formControlName", "phone", "placeholder", "9876543210", "autocomplete", "tel", 1, "form-control"], [1, "bi", "bi-lock"], ["type", "password", "formControlName", "password", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022", "autocomplete", "new-password", 1, "form-control"], [1, "bi", "bi-person-badge"], ["formControlName", "role", 1, "form-control", "form-select-custom"], [3, "value", 4, "ngFor", "ngForOf"], ["class", "auth-alert auth-alert-danger", 4, "ngIf"], ["class", "auth-alert auth-alert-success", 4, "ngIf"], ["type", "submit", 1, "btn-auth-primary", 3, "disabled"], [4, "ngIf"], [1, "auth-divider"], ["routerLink", "/login", 1, "btn-auth-secondary"], [1, "bi", "bi-box-arrow-in-right"], [1, "auth-footer-note"], [1, "bi", "bi-shield-lock"], [3, "value"], [1, "auth-alert", "auth-alert-danger"], [1, "bi", "bi-exclamation-triangle-fill"], [1, "auth-alert", "auth-alert-success"], [1, "bi", "bi-check-circle-fill"], [1, "bi", "bi-person-plus-fill"], [1, "bi", "bi-arrow-clockwise", "spin"]], template: function RegisterComponent_Template(rf, ctx) {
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
        \u0275\u0275text(22, "Create Your Account \u{1F331}");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "p");
        \u0275\u0275text(24, "Join AgriTrack and start managing your operations");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(25, "form", 14);
        \u0275\u0275listener("ngSubmit", function RegisterComponent_Template_form_ngSubmit_25_listener() {
          return ctx.submit();
        });
        \u0275\u0275elementStart(26, "div", 15)(27, "label", 16);
        \u0275\u0275text(28, "Full Name");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "div", 17);
        \u0275\u0275element(30, "i", 18)(31, "input", 19);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(32, "div", 15)(33, "label", 16);
        \u0275\u0275text(34, "Email Address");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "div", 17);
        \u0275\u0275element(36, "i", 20)(37, "input", 21);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(38, "div", 22)(39, "div", 15)(40, "label", 16);
        \u0275\u0275text(41, "Phone");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(42, "div", 17);
        \u0275\u0275element(43, "i", 23)(44, "input", 24);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(45, "div", 15)(46, "label", 16);
        \u0275\u0275text(47, "Password");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(48, "div", 17);
        \u0275\u0275element(49, "i", 25)(50, "input", 26);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(51, "div", 15)(52, "label", 16);
        \u0275\u0275text(53, "Select Your Role");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(54, "div", 17);
        \u0275\u0275element(55, "i", 27);
        \u0275\u0275elementStart(56, "select", 28);
        \u0275\u0275template(57, RegisterComponent_option_57_Template, 2, 2, "option", 29);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(58, RegisterComponent_div_58_Template, 4, 1, "div", 30)(59, RegisterComponent_div_59_Template, 4, 1, "div", 31);
        \u0275\u0275elementStart(60, "button", 32);
        \u0275\u0275template(61, RegisterComponent_span_61_Template, 3, 0, "span", 33)(62, RegisterComponent_span_62_Template, 3, 0, "span", 33);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(63, "div", 34)(64, "span");
        \u0275\u0275text(65, "Already a member?");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(66, "a", 35);
        \u0275\u0275element(67, "i", 36);
        \u0275\u0275text(68, " Sign In ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(69, "div", 37);
        \u0275\u0275element(70, "i", 38);
        \u0275\u0275text(71, " Your data is secure with AgriTrack ");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(25);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(32);
        \u0275\u0275property("ngForOf", ctx.roles);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.success);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loading);
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], styles: [`

.auth-page[_ngcontent-%COMP%] {
  min-height: 100vh;
  display: flex;
  background: #F4F7F5;
}
.auth-brand-panel[_ngcontent-%COMP%] {
  flex: 1;
  background:
    linear-gradient(
      135deg,
      #1B4332 0%,
      #2D6A4F 55%,
      #52B788 100%);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem;
  position: relative;
  overflow: hidden;
}
.auth-brand-content[_ngcontent-%COMP%] {
  position: relative;
  z-index: 2;
  text-align: center;
  max-width: 420px;
}
.auth-brand-logo[_ngcontent-%COMP%] {
  width: 96px;
  height: 96px;
  background:
    linear-gradient(
      135deg,
      #95D5B2 0%,
      #52B788 100%);
  border-radius: 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: #fff;
  margin-bottom: 1.75rem;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.28);
}
.auth-brand-title[_ngcontent-%COMP%] {
  font-size: 3.5rem;
  font-weight: 800;
  letter-spacing: -0.5px;
  margin: 0 0 0.75rem;
  color: #fff;
}
.auth-brand-tagline[_ngcontent-%COMP%] {
  font-size: 1.15rem;
  color: rgba(255, 255, 255, 0.85);
  margin: 0;
  font-weight: 400;
  line-height: 1.5;
}
.auth-brand-decor[_ngcontent-%COMP%] {
  position: absolute;
  border-radius: 50%;
  filter: blur(50px);
  z-index: 1;
}
.decor-1[_ngcontent-%COMP%] {
  width: 320px;
  height: 320px;
  background: rgba(149, 213, 178, 0.25);
  top: -100px;
  right: -80px;
}
.decor-2[_ngcontent-%COMP%] {
  width: 260px;
  height: 260px;
  background: rgba(216, 166, 87, 0.18);
  bottom: -80px;
  left: -60px;
}
.auth-form-panel[_ngcontent-%COMP%] {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1.5rem;
  background: #F4F7F5;
  overflow-y: auto;
}
.auth-card-modern[_ngcontent-%COMP%] {
  background: #fff;
  width: 100%;
  max-width: 460px;
  padding: 2.25rem 2.25rem;
  border-radius: 18px;
  box-shadow: 0 20px 50px rgba(27, 67, 50, 0.08);
  border: 1px solid #E5E9E7;
}
.register-card[_ngcontent-%COMP%] {
  max-width: 500px;
}
.auth-mobile-logo[_ngcontent-%COMP%] {
  display: none;
  text-align: center;
  margin-bottom: 1.25rem;
}
.auth-logo-circle[_ngcontent-%COMP%] {
  width: 60px;
  height: 60px;
  background:
    linear-gradient(
      135deg,
      #2D6A4F 0%,
      #52B788 100%);
  border-radius: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.7rem;
  color: #fff;
  margin-bottom: 0.6rem;
  box-shadow: 0 8px 20px rgba(45, 106, 79, 0.25);
}
.auth-mobile-logo[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  color: #1B4332;
  font-weight: 700;
  margin: 0;
}
.auth-mobile-logo[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  color: #6B7C74;
  font-size: 0.85rem;
  margin: 0;
}
.auth-form-header[_ngcontent-%COMP%] {
  margin-bottom: 1.4rem;
}
.auth-form-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  font-size: 1.6rem;
  font-weight: 700;
  color: #1B4332;
  margin: 0 0 0.35rem;
}
.auth-form-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  color: #6B7C74;
  font-size: 0.9rem;
  margin: 0;
}
.auth-form[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
}
.form-row[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.85rem;
}
.form-group-modern[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
}
.form-group-modern[_ngcontent-%COMP%]   .form-label[_ngcontent-%COMP%] {
  font-size: 0.83rem;
  font-weight: 600;
  color: #1B4332;
  margin-bottom: 0.4rem;
}
.input-with-icon[_ngcontent-%COMP%] {
  position: relative;
}
.input-with-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  position: absolute;
  left: 0.95rem;
  top: 50%;
  transform: translateY(-50%);
  color: #6B7C74;
  font-size: 1.05rem;
  pointer-events: none;
  transition: color 0.2s ease;
  z-index: 2;
}
.input-with-icon[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {
  padding-left: 2.7rem !important;
  height: 44px;
  border: 1.5px solid #E5E9E7;
  border-radius: 10px;
  background: #FAFBFA;
  font-size: 0.92rem;
  width: 100%;
}
.input-with-icon[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]:focus {
  background: #fff;
  border-color: #52B788;
  box-shadow: 0 0 0 4px rgba(82, 183, 136, 0.12);
}
.input-with-icon[_ngcontent-%COMP%]:focus-within   i[_ngcontent-%COMP%] {
  color: #2D6A4F;
}
.form-select-custom[_ngcontent-%COMP%] {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='%232D6A4F'%3E%3Cpath d='M3.204 5L8 10.481 12.796 5H3.204z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 12px;
  padding-right: 2.5rem !important;
  cursor: pointer;
}
.auth-alert[_ngcontent-%COMP%] {
  padding: 0.7rem 0.9rem;
  border-radius: 10px;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.auth-alert[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 1rem;
  flex-shrink: 0;
}
.auth-alert-danger[_ngcontent-%COMP%] {
  background: #FDECEA;
  border: 1px solid rgba(192, 57, 43, 0.2);
  color: #C0392B;
}
.auth-alert-success[_ngcontent-%COMP%] {
  background: #D8F3DC;
  border: 1px solid rgba(45, 106, 79, 0.25);
  color: #1B4332;
}
.btn-auth-primary[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #2D6A4F 0%,
      #52B788 100%);
  color: #fff;
  border: none;
  height: 48px;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.25s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  box-shadow: 0 6px 18px rgba(45, 106, 79, 0.25);
  margin-top: 0.3rem;
}
.btn-auth-primary[_ngcontent-%COMP%]:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(45, 106, 79, 0.35);
}
.btn-auth-primary[_ngcontent-%COMP%]:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
.btn-auth-secondary[_ngcontent-%COMP%] {
  background: #fff;
  color: #2D6A4F;
  border: 1.5px solid #52B788;
  height: 46px;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.92rem;
  text-decoration: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  transition: all 0.2s ease;
}
.btn-auth-secondary[_ngcontent-%COMP%]:hover {
  background: #D8F3DC;
  color: #1B4332;
  border-color: #2D6A4F;
}
.auth-divider[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 0.2rem 0;
}
.auth-divider[_ngcontent-%COMP%]::before, .auth-divider[_ngcontent-%COMP%]::after {
  content: "";
  flex: 1;
  height: 1px;
  background: #E5E9E7;
}
.auth-divider[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  color: #6B7C74;
  font-size: 0.8rem;
  font-weight: 500;
}
.auth-footer-note[_ngcontent-%COMP%] {
  text-align: center;
  margin-top: 1.25rem;
  color: #6B7C74;
  font-size: 0.78rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
}
.auth-footer-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  color: #52B788;
}
.spin[_ngcontent-%COMP%] {
  display: inline-block;
  animation: _ngcontent-%COMP%_spinIcon 0.9s linear infinite;
}
@keyframes _ngcontent-%COMP%_spinIcon {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 992px) {
  .auth-brand-panel[_ngcontent-%COMP%] {
    display: none;
  }
  .auth-mobile-logo[_ngcontent-%COMP%] {
    display: block;
  }
  .auth-form-panel[_ngcontent-%COMP%] {
    padding: 1.5rem 1rem;
  }
}
@media (max-width: 600px) {
  .form-row[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
    gap: 0.95rem;
  }
}
@media (max-width: 480px) {
  .auth-card-modern[_ngcontent-%COMP%] {
    padding: 1.75rem 1.25rem;
  }
  .auth-form-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
    font-size: 1.35rem;
  }
}
/*# sourceMappingURL=register.component.css.map */`] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RegisterComponent, { className: "RegisterComponent", filePath: "src\\app\\features\\auth\\register\\register.component.ts", lineNumber: 15 });
})();
export {
  RegisterComponent
};
//# sourceMappingURL=chunk-FQKFV2A6.js.map
