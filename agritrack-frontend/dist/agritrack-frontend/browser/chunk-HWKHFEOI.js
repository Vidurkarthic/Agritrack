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

// src/app/features/admin/users/users.component.ts
function UsersComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function UsersComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.success);
  }
}
function UsersComponent_div_8_option_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r3 = ctx.$implicit;
    \u0275\u0275property("value", r_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r3);
  }
}
function UsersComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 8)(2, "h5", 14);
    \u0275\u0275element(3, "i", 15);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 16);
    \u0275\u0275listener("ngSubmit", function UsersComponent_div_8_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.submitRole());
    });
    \u0275\u0275elementStart(6, "div", 17)(7, "div", 18)(8, "label", 19);
    \u0275\u0275text(9, "New Role");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "select", 20);
    \u0275\u0275template(11, UsersComponent_div_8_option_11_Template, 2, 2, "option", 21);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 22)(13, "button", 23);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 24);
    \u0275\u0275listener("click", function UsersComponent_div_8_Template_button_click_15_listener() {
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
    \u0275\u0275textInterpolate1(" Change Role \u2014 User #", ctx_r0.editingId, "");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r0.roleForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r0.roles);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.saving ? "Updating..." : "Update Role");
  }
}
function UsersComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 8)(2, "h5", 14);
    \u0275\u0275element(3, "i", 26);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 16);
    \u0275\u0275listener("ngSubmit", function UsersComponent_div_9_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.submitEdit());
    });
    \u0275\u0275elementStart(6, "div", 17)(7, "div", 18)(8, "label", 19);
    \u0275\u0275text(9, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 18)(12, "label", 19);
    \u0275\u0275text(13, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 18)(16, "label", 19);
    \u0275\u0275text(17, "Phone");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "input", 29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 22)(20, "button", 23);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 24);
    \u0275\u0275listener("click", function UsersComponent_div_9_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancel());
    });
    \u0275\u0275text(23, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Edit User #", ctx_r0.editingId, "");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r0.editForm);
    \u0275\u0275advance(15);
    \u0275\u0275property("disabled", ctx_r0.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.saving ? "Saving..." : "Save");
  }
}
function UsersComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275element(1, "i", 3);
    \u0275\u0275text(2, " Loading users...");
    \u0275\u0275elementEnd();
  }
}
function UsersComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275text(1, "No users yet.");
    \u0275\u0275elementEnd();
  }
}
function UsersComponent_div_14_tr_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td")(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td")(11, "span", 35);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td")(14, "small");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "td")(17, "small", 30);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "td", 33)(21, "button", 36);
    \u0275\u0275listener("click", function UsersComponent_div_14_tr_21_Template_button_click_21_listener() {
      const u_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openEdit(u_r6));
    });
    \u0275\u0275element(22, "i", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 38);
    \u0275\u0275listener("click", function UsersComponent_div_14_tr_21_Template_button_click_23_listener() {
      const u_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openRole(u_r6));
    });
    \u0275\u0275element(24, "i", 39);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const u_r6 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", u_r6.userId, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(u_r6.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(u_r6.email);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(u_r6.phone);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.roleBadge(u_r6.role));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(u_r6.role);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(u_r6.status);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(19, 8, u_r6.createdAt, "short"));
  }
}
function UsersComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "table", 32)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Phone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Role");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Created");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th", 33);
    \u0275\u0275text(19, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "tbody");
    \u0275\u0275template(21, UsersComponent_div_14_tr_21_Template, 25, 11, "tr", 34);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(21);
    \u0275\u0275property("ngForOf", ctx_r0.users);
  }
}
var UsersComponent = class _UsersComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.auth = inject(AuthService);
    this.users = [];
    this.roles = ALL_ROLES;
    this.loading = false;
    this.saving = false;
    this.error = "";
    this.success = "";
    this.mode = "none";
    this.editingId = null;
    this.roleForm = this.fb.group({
      role: ["FARMER", Validators.required]
    });
    this.editForm = this.fb.group({
      name: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
      phone: ["", Validators.required]
    });
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    this.auth.listUsers().subscribe({
      next: (list) => {
        this.users = list || [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load users";
      }
    });
  }
  openRole(u) {
    this.mode = "role";
    this.editingId = u.userId;
    this.error = "";
    this.success = "";
    this.roleForm.patchValue({ role: u.role });
  }
  submitRole() {
    if (this.editingId == null)
      return;
    this.saving = true;
    this.auth.updateRole(this.editingId, { role: this.roleForm.value.role }).subscribe({
      next: () => {
        this.saving = false;
        this.mode = "none";
        this.success = "Role updated";
        this.load();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Update failed";
      }
    });
  }
  openEdit(u) {
    this.mode = "edit";
    this.editingId = u.userId;
    this.error = "";
    this.success = "";
    this.editForm.patchValue({ name: u.name, email: u.email, phone: u.phone });
  }
  submitEdit() {
    if (this.editingId == null)
      return;
    if (this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    const v = this.editForm.value;
    this.auth.updateUser(this.editingId, { name: v.name, email: v.email, phone: v.phone }).subscribe({
      next: () => {
        this.saving = false;
        this.mode = "none";
        this.success = "User updated";
        this.load();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Update failed";
      }
    });
  }
  cancel() {
    this.mode = "none";
    this.editingId = null;
    this.error = "";
    this.success = "";
  }
  roleBadge(r) {
    switch (r) {
      case "ADMIN":
        return "bg-danger";
      case "AUDITOR":
        return "bg-dark";
      case "DISPATCHER":
        return "bg-primary";
      case "WAREHOUSE":
        return "bg-info text-dark";
      case "DRIVER":
        return "bg-warning text-dark";
      case "INSPECTOR":
        return "bg-secondary";
      case "BUYER":
        return "bg-success";
      case "FARMER":
        return "bg-success";
      default:
        return "bg-secondary";
    }
  }
  static {
    this.\u0275fac = function UsersComponent_Factory(t) {
      return new (t || _UsersComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UsersComponent, selectors: [["app-users"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 15, vars: 8, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], [1, "btn", "btn-outline-primary", "btn-sm", 3, "click", "disabled"], [1, "bi", "bi-arrow-clockwise"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "alert alert-success py-2 small", 4, "ngIf"], ["class", "card shadow-sm mb-3", 4, "ngIf"], [1, "card", "shadow-sm"], [1, "card-body"], ["class", "text-muted", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-success", "py-2", "small"], [1, "card", "shadow-sm", "mb-3"], [1, "card-title"], [1, "bi", "bi-shield-lock", "text-primary"], [3, "ngSubmit", "formGroup"], [1, "row", "g-2"], [1, "col-md-4"], [1, "form-label"], ["formControlName", "role", 1, "form-select"], [3, "value", 4, "ngFor", "ngForOf"], [1, "mt-3"], [1, "btn", "btn-primary", "me-2", 3, "disabled"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], [3, "value"], [1, "bi", "bi-pencil", "text-primary"], ["formControlName", "name", 1, "form-control"], ["formControlName", "email", 1, "form-control"], ["formControlName", "phone", 1, "form-control"], [1, "text-muted"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle"], [1, "text-end"], [4, "ngFor", "ngForOf"], [1, "badge", 3, "ngClass"], ["title", "Edit", 1, "btn", "btn-sm", "btn-outline-primary", "me-1", 3, "click"], [1, "bi", "bi-pencil"], ["title", "Change role", 1, "btn", "btn-sm", "btn-outline-warning", 3, "click"], [1, "bi", "bi-shield-lock"]], template: function UsersComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "User Management");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "button", 2);
        \u0275\u0275listener("click", function UsersComponent_Template_button_click_3_listener() {
          return ctx.load();
        });
        \u0275\u0275element(4, "i", 3);
        \u0275\u0275text(5, " Refresh ");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(6, UsersComponent_div_6_Template, 2, 1, "div", 4)(7, UsersComponent_div_7_Template, 2, 1, "div", 5)(8, UsersComponent_div_8_Template, 17, 5, "div", 6)(9, UsersComponent_div_9_Template, 24, 4, "div", 6);
        \u0275\u0275elementStart(10, "div", 7)(11, "div", 8);
        \u0275\u0275template(12, UsersComponent_div_12_Template, 3, 0, "div", 9)(13, UsersComponent_div_13_Template, 2, 0, "div", 9)(14, UsersComponent_div_14_Template, 22, 1, "div", 10);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", ctx.loading);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.success);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode === "role");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode === "edit");
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.users.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.users.length > 0);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DatePipe, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UsersComponent, { className: "UsersComponent", filePath: "src\\app\\features\\admin\\users\\users.component.ts", lineNumber: 16 });
})();
export {
  UsersComponent
};
//# sourceMappingURL=chunk-HWKHFEOI.js.map
