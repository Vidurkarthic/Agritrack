import {
  WarehouseService
} from "./chunk-S4QLPCE4.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-27HURNB2.js";
import {
  RouterLink
} from "./chunk-EZ2KDHHB.js";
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
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3
} from "./chunk-QYBCP5YR.js";

// src/app/features/warehouse/conditions/conditions.component.ts
function ConditionsComponent_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 15);
    \u0275\u0275listener("click", function ConditionsComponent_button_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openCreate());
    });
    \u0275\u0275element(1, "i", 16);
    \u0275\u0275text(2, " Log Reading ");
    \u0275\u0275elementEnd();
  }
}
function ConditionsComponent_option_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const w_r3 = ctx.$implicit;
    \u0275\u0275property("ngValue", w_r3.warehouseId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", w_r3.name, " (#", w_r3.warehouseId, ")");
  }
}
function ConditionsComponent_option_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r4 = ctx.$implicit;
    \u0275\u0275property("ngValue", s_r4.slotId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3("", s_r4.slotCode, " (#", s_r4.slotId, ") \u2014 ", s_r4.status, "");
  }
}
function ConditionsComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error);
  }
}
function ConditionsComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.success);
  }
}
function ConditionsComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275element(1, "i", 21);
    \u0275\u0275text(2, " Loading warehouses...");
    \u0275\u0275elementEnd();
  }
}
function ConditionsComponent_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275element(1, "i", 23);
    \u0275\u0275text(2, " No warehouses configured yet. Please ask an administrator to add a warehouse first.\n");
    \u0275\u0275elementEnd();
  }
}
function ConditionsComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275element(1, "i", 23);
    \u0275\u0275text(2, " This warehouse has no storage slots yet. ");
    \u0275\u0275elementStart(3, "a", 24);
    \u0275\u0275text(4, "Add a slot");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " first.\n");
    \u0275\u0275elementEnd();
  }
}
function ConditionsComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25)(1, "div", 26)(2, "h5", 27);
    \u0275\u0275element(3, "i", 28);
    \u0275\u0275text(4, " New Condition Reading");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 29);
    \u0275\u0275listener("ngSubmit", function ConditionsComponent_div_20_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitCreate());
    });
    \u0275\u0275elementStart(6, "div", 30)(7, "div", 31)(8, "label", 32);
    \u0275\u0275text(9, "Temperature (\xB0C)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 31)(12, "label", 32);
    \u0275\u0275text(13, "Humidity (%)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 31)(16, "label", 32);
    \u0275\u0275text(17, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "select", 35)(19, "option", 36);
    \u0275\u0275text(20, "NORMAL");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "option", 37);
    \u0275\u0275text(22, "WARNING");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "option", 38);
    \u0275\u0275text(24, "BREACH");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(25, "div", 39)(26, "button", 40);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "button", 41);
    \u0275\u0275listener("click", function ConditionsComponent_div_20_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275text(29, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r1.createForm);
    \u0275\u0275advance(21);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.saving ? "Saving..." : "Save Reading");
  }
}
function ConditionsComponent_div_21_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275element(1, "i", 21);
    \u0275\u0275text(2, " Loading logs...");
    \u0275\u0275elementEnd();
  }
}
function ConditionsComponent_div_21_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1, "No condition readings yet for this slot.");
    \u0275\u0275elementEnd();
  }
}
function ConditionsComponent_div_21_div_4_tr_19_Template(rf, ctx) {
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
    \u0275\u0275elementStart(9, "td")(10, "span", 47);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td")(13, "small");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td")(16, "small", 20);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "date");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const l_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", l_r6.logId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r6.slotCode);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r6.temperatureC);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r6.humidityPct);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.conditionBadge(l_r6.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(l_r6.status);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(l_r6.recordedBy);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(18, 8, l_r6.recordedAt, "medium"));
  }
}
function ConditionsComponent_div_21_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44)(1, "table", 45)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Log ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Slot");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Temperature (\xB0C)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Humidity (%)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Recorded By");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Recorded At");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "tbody");
    \u0275\u0275template(19, ConditionsComponent_div_21_div_4_tr_19_Template, 19, 11, "tr", 46);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(19);
    \u0275\u0275property("ngForOf", ctx_r1.logs);
  }
}
function ConditionsComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42)(1, "div", 26);
    \u0275\u0275template(2, ConditionsComponent_div_21_div_2_Template, 3, 0, "div", 11)(3, ConditionsComponent_div_21_div_3_Template, 2, 0, "div", 11)(4, ConditionsComponent_div_21_div_4_Template, 20, 1, "div", 43);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.loadingLogs);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loadingLogs && ctx_r1.logs.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loadingLogs && ctx_r1.logs.length > 0);
  }
}
var ConditionsComponent = class _ConditionsComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.warehouseService = inject(WarehouseService);
    this.auth = inject(AuthService);
    this.warehouses = [];
    this.slots = [];
    this.logs = [];
    this.selectedWarehouseId = null;
    this.selectedSlotId = null;
    this.loading = false;
    this.loadingSlots = false;
    this.loadingLogs = false;
    this.saving = false;
    this.error = "";
    this.success = "";
    this.showCreate = false;
    this.user = this.auth.currentUser();
    this.createForm = this.fb.group({
      temperatureC: [4, [Validators.required]],
      humidityPct: [60, [Validators.required, Validators.min(0), Validators.max(100)]],
      status: ["NORMAL"]
    });
  }
  ngOnInit() {
    this.loading = true;
    this.warehouseService.list().subscribe({
      next: (list) => {
        this.warehouses = list || [];
        this.loading = false;
        if (this.warehouses.length > 0)
          this.selectWarehouse(this.warehouses[0].warehouseId);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load warehouses";
      }
    });
  }
  selectWarehouse(id) {
    this.selectedWarehouseId = Number(id);
    this.selectedSlotId = null;
    this.slots = [];
    this.logs = [];
    this.loadSlots();
  }
  loadSlots() {
    if (this.selectedWarehouseId == null)
      return;
    this.loadingSlots = true;
    this.warehouseService.listSlots(this.selectedWarehouseId).subscribe({
      next: (list) => {
        this.slots = list || [];
        this.loadingSlots = false;
        if (this.slots.length > 0)
          this.selectSlot(this.slots[0].slotId);
      },
      error: (err) => {
        this.loadingSlots = false;
        this.error = err?.error?.message || "Failed to load slots";
      }
    });
  }
  selectSlot(id) {
    this.selectedSlotId = Number(id);
    this.showCreate = false;
    this.error = "";
    this.success = "";
    this.loadLogs();
  }
  loadLogs() {
    if (this.selectedSlotId == null)
      return;
    this.loadingLogs = true;
    this.warehouseService.listConditions(this.selectedSlotId).subscribe({
      next: (list) => {
        this.logs = list || [];
        this.loadingLogs = false;
      },
      error: (err) => {
        this.loadingLogs = false;
        this.error = err?.error?.message || "Failed to load condition logs";
      }
    });
  }
  openCreate() {
    this.showCreate = true;
    this.error = "";
    this.success = "";
    this.createForm.reset({ temperatureC: 4, humidityPct: 60, status: "NORMAL" });
  }
  submitCreate() {
    if (this.selectedSlotId == null || !this.user)
      return;
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    const v = this.createForm.value;
    this.warehouseService.logCondition(this.selectedSlotId, {
      temperatureC: Number(v.temperatureC),
      humidityPct: Number(v.humidityPct),
      recordedBy: this.user.email,
      status: v.status || "NORMAL"
    }).subscribe({
      next: () => {
        this.saving = false;
        this.showCreate = false;
        this.success = "Condition log recorded";
        this.loadLogs();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Log failed";
      }
    });
  }
  cancel() {
    this.showCreate = false;
    this.error = "";
    this.success = "";
  }
  conditionBadge(s) {
    switch ((s || "").toUpperCase()) {
      case "NORMAL":
        return "bg-success";
      case "WARNING":
        return "bg-warning text-dark";
      case "BREACH":
      case "CRITICAL":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  }
  static {
    this.\u0275fac = function ConditionsComponent_Factory(t) {
      return new (t || _ConditionsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ConditionsComponent, selectors: [["app-conditions"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 22, vars: 13, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center", "flex-wrap", "gap-2"], [1, "page-title", "mb-0"], ["class", "btn btn-success", 3, "click", 4, "ngIf"], [1, "row", "g-2", "mb-3"], [1, "col-md-6"], [1, "form-label", "small", "text-muted"], ["name", "wh", 1, "form-select", 3, "ngModelChange", "ngModel"], [3, "ngValue", 4, "ngFor", "ngForOf"], ["name", "slot", 1, "form-select", 3, "ngModelChange", "ngModel", "disabled"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "alert alert-success py-2 small", 4, "ngIf"], ["class", "text-muted", 4, "ngIf"], ["class", "alert alert-warning", 4, "ngIf"], ["class", "card shadow-sm mb-3", 4, "ngIf"], ["class", "card shadow-sm", 4, "ngIf"], [1, "btn", "btn-success", 3, "click"], [1, "bi", "bi-plus-circle"], [3, "ngValue"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-success", "py-2", "small"], [1, "text-muted"], [1, "bi", "bi-arrow-clockwise"], [1, "alert", "alert-warning"], [1, "bi", "bi-exclamation-circle"], ["routerLink", "/warehouse/slots", 1, "alert-link"], [1, "card", "shadow-sm", "mb-3"], [1, "card-body"], [1, "card-title"], [1, "bi", "bi-thermometer-half", "text-success"], [3, "ngSubmit", "formGroup"], [1, "row", "g-2"], [1, "col-md-3"], [1, "form-label"], ["type", "number", "formControlName", "temperatureC", "step", "0.1", 1, "form-control"], ["type", "number", "formControlName", "humidityPct", "min", "0", "max", "100", "step", "1", 1, "form-control"], ["formControlName", "status", 1, "form-select"], ["value", "NORMAL"], ["value", "WARNING"], ["value", "BREACH"], [1, "mt-3"], [1, "btn", "btn-primary", "me-2", 3, "disabled"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], [1, "card", "shadow-sm"], ["class", "table-responsive", 4, "ngIf"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle"], [4, "ngFor", "ngForOf"], [1, "badge", 3, "ngClass"]], template: function ConditionsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "Cold-Chain Condition Logs");
        \u0275\u0275elementEnd();
        \u0275\u0275template(3, ConditionsComponent_button_3_Template, 3, 0, "button", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 3)(5, "div", 4)(6, "label", 5);
        \u0275\u0275text(7, "Warehouse");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "select", 6);
        \u0275\u0275listener("ngModelChange", function ConditionsComponent_Template_select_ngModelChange_8_listener($event) {
          return ctx.selectWarehouse($event);
        });
        \u0275\u0275template(9, ConditionsComponent_option_9_Template, 2, 3, "option", 7);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 4)(11, "label", 5);
        \u0275\u0275text(12, "Storage Slot");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "select", 8);
        \u0275\u0275listener("ngModelChange", function ConditionsComponent_Template_select_ngModelChange_13_listener($event) {
          return ctx.selectSlot($event);
        });
        \u0275\u0275template(14, ConditionsComponent_option_14_Template, 2, 4, "option", 7);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(15, ConditionsComponent_div_15_Template, 2, 1, "div", 9)(16, ConditionsComponent_div_16_Template, 2, 1, "div", 10)(17, ConditionsComponent_div_17_Template, 3, 0, "div", 11)(18, ConditionsComponent_div_18_Template, 3, 0, "div", 12)(19, ConditionsComponent_div_19_Template, 6, 0, "div", 12)(20, ConditionsComponent_div_20_Template, 30, 3, "div", 13)(21, ConditionsComponent_div_21_Template, 5, 3, "div", 14);
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.selectedSlotId != null && !ctx.showCreate);
        \u0275\u0275advance(5);
        \u0275\u0275property("ngModel", ctx.selectedWarehouseId);
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.warehouses);
        \u0275\u0275advance(4);
        \u0275\u0275property("ngModel", ctx.selectedSlotId)("disabled", ctx.slots.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.slots);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.success);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.warehouses.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.warehouses.length > 0 && ctx.slots.length === 0 && !ctx.loadingSlots);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.showCreate);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.selectedSlotId != null);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DatePipe, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, MaxValidator, FormGroupDirective, FormControlName, FormsModule, NgModel, RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ConditionsComponent, { className: "ConditionsComponent", filePath: "src\\app\\features\\warehouse\\conditions\\conditions.component.ts", lineNumber: 17 });
})();
export {
  ConditionsComponent
};
//# sourceMappingURL=chunk-G77BERIK.js.map
