import {
  TransportService
} from "./chunk-WEOSATCZ.js";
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
import "./chunk-UNDL5YA3.js";
import {
  CommonModule,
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
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QYBCP5YR.js";

// src/app/features/admin/vehicles/vehicles.component.ts
function VehiclesComponent_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275listener("click", function VehiclesComponent_button_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openCreate());
    });
    \u0275\u0275element(1, "i", 11);
    \u0275\u0275text(2, " New Vehicle ");
    \u0275\u0275elementEnd();
  }
}
function VehiclesComponent_div_4_Template(rf, ctx) {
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
function VehiclesComponent_div_5_Template(rf, ctx) {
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
function VehiclesComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 7)(2, "h5", 15);
    \u0275\u0275element(3, "i", 16);
    \u0275\u0275text(4, " New Vehicle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 17);
    \u0275\u0275listener("ngSubmit", function VehiclesComponent_div_6_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitCreate());
    });
    \u0275\u0275elementStart(6, "div", 18)(7, "div", 19)(8, "label", 20);
    \u0275\u0275text(9, "Reg Number");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 19)(12, "label", 20);
    \u0275\u0275text(13, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "select", 22)(15, "option", 23);
    \u0275\u0275text(16, "TRUCK");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "option", 24);
    \u0275\u0275text(18, "VAN");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "option", 25);
    \u0275\u0275text(20, "REFRIGERATED");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "option", 26);
    \u0275\u0275text(22, "AUTO");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 19)(24, "label", 20);
    \u0275\u0275text(25, "Capacity (Kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(26, "input", 27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 28)(28, "button", 29);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "button", 30);
    \u0275\u0275listener("click", function VehiclesComponent_div_6_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275text(31, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r1.createForm);
    \u0275\u0275advance(23);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.saving ? "Creating..." : "Create");
  }
}
function VehiclesComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 7)(2, "h5", 15);
    \u0275\u0275element(3, "i", 31);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 17);
    \u0275\u0275listener("ngSubmit", function VehiclesComponent_div_7_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitEdit());
    });
    \u0275\u0275elementStart(6, "div", 18)(7, "div", 32)(8, "label", 20);
    \u0275\u0275text(9, "Reg Number");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 32)(12, "label", 20);
    \u0275\u0275text(13, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "select", 22)(15, "option", 23);
    \u0275\u0275text(16, "TRUCK");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "option", 24);
    \u0275\u0275text(18, "VAN");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "option", 25);
    \u0275\u0275text(20, "REFRIGERATED");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "option", 26);
    \u0275\u0275text(22, "AUTO");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 32)(24, "label", 20);
    \u0275\u0275text(25, "Capacity (Kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(26, "input", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 32)(28, "label", 20);
    \u0275\u0275text(29, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "select", 34)(31, "option", 35);
    \u0275\u0275text(32, "AVAILABLE");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "option", 36);
    \u0275\u0275text(34, "IN_TRANSIT");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "option", 37);
    \u0275\u0275text(36, "MAINTENANCE");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "option", 38);
    \u0275\u0275text(38, "RETIRED");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(39, "div", 28)(40, "button", 29);
    \u0275\u0275text(41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "button", 30);
    \u0275\u0275listener("click", function VehiclesComponent_div_7_Template_button_click_42_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275text(43, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Edit Vehicle #", ctx_r1.editingId, "");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.editForm);
    \u0275\u0275advance(35);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.saving ? "Saving..." : "Save");
  }
}
function VehiclesComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 7)(2, "h5", 15);
    \u0275\u0275element(3, "i", 39);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 17);
    \u0275\u0275listener("ngSubmit", function VehiclesComponent_div_8_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitStatus());
    });
    \u0275\u0275elementStart(6, "div", 18)(7, "div", 19)(8, "select", 34)(9, "option", 35);
    \u0275\u0275text(10, "AVAILABLE");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "option", 36);
    \u0275\u0275text(12, "IN_TRANSIT");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "option", 37);
    \u0275\u0275text(14, "MAINTENANCE");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "option", 38);
    \u0275\u0275text(16, "RETIRED");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(17, "div", 28)(18, "button", 29);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 30);
    \u0275\u0275listener("click", function VehiclesComponent_div_8_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275text(21, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Change Status \u2014 Vehicle #", ctx_r1.editingId, "");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.statusForm);
    \u0275\u0275advance(13);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.saving ? "Updating..." : "Update Status");
  }
}
function VehiclesComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275element(1, "i", 41);
    \u0275\u0275text(2, " Loading...");
    \u0275\u0275elementEnd();
  }
}
function VehiclesComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275text(1, "No vehicles yet. Click ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3, "New Vehicle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " to register one.");
    \u0275\u0275elementEnd();
  }
}
function VehiclesComponent_div_13_tr_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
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
    \u0275\u0275elementStart(10, "td")(11, "span", 46);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td", 44)(14, "button", 47);
    \u0275\u0275listener("click", function VehiclesComponent_div_13_tr_17_Template_button_click_14_listener() {
      const v_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openEdit(v_r7));
    });
    \u0275\u0275element(15, "i", 48);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 49);
    \u0275\u0275listener("click", function VehiclesComponent_div_13_tr_17_Template_button_click_16_listener() {
      const v_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openStatus(v_r7));
    });
    \u0275\u0275element(17, "i", 50);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const v_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", v_r7.vehicleId, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(v_r7.regNumber);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(v_r7.type);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", v_r7.capacityKg, " kg");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.statusBadge(v_r7.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(v_r7.status);
  }
}
function VehiclesComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42)(1, "table", 43)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Reg Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Capacity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 44);
    \u0275\u0275text(15, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275template(17, VehiclesComponent_div_13_tr_17_Template, 18, 6, "tr", 45);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(17);
    \u0275\u0275property("ngForOf", ctx_r1.vehicles);
  }
}
var VehiclesComponent = class _VehiclesComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.transport = inject(TransportService);
    this.vehicles = [];
    this.loading = false;
    this.saving = false;
    this.error = "";
    this.success = "";
    this.mode = "none";
    this.editingId = null;
    this.createForm = this.fb.group({
      regNumber: ["", Validators.required],
      type: ["TRUCK", Validators.required],
      capacityKg: [0, [Validators.required, Validators.min(0.1)]]
    });
    this.editForm = this.fb.group({
      regNumber: ["", Validators.required],
      type: ["TRUCK", Validators.required],
      capacityKg: [0, [Validators.required, Validators.min(0.1)]],
      status: ["AVAILABLE"]
    });
    this.statusForm = this.fb.group({
      status: ["AVAILABLE", Validators.required]
    });
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    this.transport.listVehicles().subscribe({
      next: (list) => {
        this.vehicles = list || [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load vehicles";
      }
    });
  }
  openCreate() {
    this.mode = "create";
    this.editingId = null;
    this.error = "";
    this.success = "";
    this.createForm.reset({ regNumber: "", type: "TRUCK", capacityKg: 0 });
  }
  submitCreate() {
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    const v = this.createForm.value;
    this.transport.createVehicle({
      regNumber: v.regNumber,
      type: v.type,
      capacityKg: Number(v.capacityKg)
    }).subscribe({
      next: () => {
        this.saving = false;
        this.mode = "none";
        this.success = "Vehicle created";
        this.load();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Create failed";
      }
    });
  }
  openEdit(v) {
    this.mode = "edit";
    this.editingId = v.vehicleId;
    this.error = "";
    this.success = "";
    this.editForm.patchValue({ regNumber: v.regNumber, type: v.type, capacityKg: v.capacityKg, status: v.status });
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
    this.transport.updateVehicle(this.editingId, {
      regNumber: v.regNumber,
      type: v.type,
      capacityKg: Number(v.capacityKg),
      status: v.status
    }).subscribe({
      next: () => {
        this.saving = false;
        this.mode = "none";
        this.success = "Vehicle updated";
        this.load();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Update failed";
      }
    });
  }
  openStatus(v) {
    this.mode = "status";
    this.editingId = v.vehicleId;
    this.error = "";
    this.success = "";
    this.statusForm.patchValue({ status: v.status });
  }
  submitStatus() {
    if (this.editingId == null)
      return;
    this.saving = true;
    this.transport.updateVehicleStatus(this.editingId, { status: this.statusForm.value.status }).subscribe({
      next: () => {
        this.saving = false;
        this.mode = "none";
        this.success = "Status updated";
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
  statusBadge(s) {
    switch ((s || "").toUpperCase()) {
      case "AVAILABLE":
        return "bg-success";
      case "IN_TRANSIT":
        return "bg-primary";
      case "MAINTENANCE":
        return "bg-warning text-dark";
      case "RETIRED":
        return "bg-secondary";
      default:
        return "bg-secondary";
    }
  }
  static {
    this.\u0275fac = function VehiclesComponent_Factory(t) {
      return new (t || _VehiclesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VehiclesComponent, selectors: [["app-vehicles"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 14, vars: 9, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], ["class", "btn btn-success", 3, "click", 4, "ngIf"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "alert alert-success py-2 small", 4, "ngIf"], ["class", "card shadow-sm mb-3", 4, "ngIf"], [1, "card", "shadow-sm"], [1, "card-body"], ["class", "text-muted", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "btn", "btn-success", 3, "click"], [1, "bi", "bi-plus-circle"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-success", "py-2", "small"], [1, "card", "shadow-sm", "mb-3"], [1, "card-title"], [1, "bi", "bi-truck", "text-success"], [3, "ngSubmit", "formGroup"], [1, "row", "g-2"], [1, "col-md-4"], [1, "form-label"], ["formControlName", "regNumber", "placeholder", "e.g. TN-09-AB-1234", 1, "form-control"], ["formControlName", "type", 1, "form-select"], ["value", "TRUCK"], ["value", "VAN"], ["value", "REFRIGERATED"], ["value", "AUTO"], ["type", "number", "formControlName", "capacityKg", "min", "0.1", "step", "0.1", 1, "form-control"], [1, "mt-3"], [1, "btn", "btn-primary", "me-2", 3, "disabled"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], [1, "bi", "bi-pencil", "text-primary"], [1, "col-md-3"], ["formControlName", "regNumber", 1, "form-control"], ["formControlName", "status", 1, "form-select"], ["value", "AVAILABLE"], ["value", "IN_TRANSIT"], ["value", "MAINTENANCE"], ["value", "RETIRED"], [1, "bi", "bi-arrow-repeat", "text-warning"], [1, "text-muted"], [1, "bi", "bi-arrow-clockwise"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle"], [1, "text-end"], [4, "ngFor", "ngForOf"], [1, "badge", 3, "ngClass"], ["title", "Edit", 1, "btn", "btn-sm", "btn-outline-primary", "me-1", 3, "click"], [1, "bi", "bi-pencil"], ["title", "Change status", 1, "btn", "btn-sm", "btn-outline-warning", 3, "click"], [1, "bi", "bi-arrow-repeat"]], template: function VehiclesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "Vehicle Registry");
        \u0275\u0275elementEnd();
        \u0275\u0275template(3, VehiclesComponent_button_3_Template, 3, 0, "button", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, VehiclesComponent_div_4_Template, 2, 1, "div", 3)(5, VehiclesComponent_div_5_Template, 2, 1, "div", 4)(6, VehiclesComponent_div_6_Template, 32, 3, "div", 5)(7, VehiclesComponent_div_7_Template, 44, 4, "div", 5)(8, VehiclesComponent_div_8_Template, 22, 4, "div", 5);
        \u0275\u0275elementStart(9, "div", 6)(10, "div", 7);
        \u0275\u0275template(11, VehiclesComponent_div_11_Template, 3, 0, "div", 8)(12, VehiclesComponent_div_12_Template, 5, 0, "div", 8)(13, VehiclesComponent_div_13_Template, 18, 1, "div", 9);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.mode === "none");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.success);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode === "create");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode === "edit");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode === "status");
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.vehicles.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.vehicles.length > 0);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VehiclesComponent, { className: "VehiclesComponent", filePath: "src\\app\\features\\admin\\vehicles\\vehicles.component.ts", lineNumber: 15 });
})();
export {
  VehiclesComponent
};
//# sourceMappingURL=chunk-GB3O3FXY.js.map
