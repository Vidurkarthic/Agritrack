import {
  WarehouseService
} from "./chunk-S4QLPCE4.js";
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
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-QYBCP5YR.js";

// src/app/features/warehouse/warehouses/warehouses.component.ts
function WarehousesComponent_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275listener("click", function WarehousesComponent_button_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openCreate());
    });
    \u0275\u0275element(1, "i", 11);
    \u0275\u0275text(2, " New Warehouse ");
    \u0275\u0275elementEnd();
  }
}
function WarehousesComponent_div_4_Template(rf, ctx) {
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
function WarehousesComponent_div_5_Template(rf, ctx) {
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
function WarehousesComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 7)(2, "h5", 15);
    \u0275\u0275element(3, "i", 16);
    \u0275\u0275text(4, " New Warehouse");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 17);
    \u0275\u0275listener("ngSubmit", function WarehousesComponent_div_6_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitCreate());
    });
    \u0275\u0275elementStart(6, "div", 18)(7, "div", 19)(8, "label", 20);
    \u0275\u0275text(9, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 19)(12, "label", 20);
    \u0275\u0275text(13, "Location");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 19)(16, "label", 20);
    \u0275\u0275text(17, "Capacity (Ton)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "input", 23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 24)(20, "button", 25);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 26);
    \u0275\u0275listener("click", function WarehousesComponent_div_6_Template_button_click_22_listener() {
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
    \u0275\u0275textInterpolate(ctx_r1.saving ? "Creating..." : "Create");
  }
}
function WarehousesComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 7)(2, "h5", 15);
    \u0275\u0275element(3, "i", 27);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 17);
    \u0275\u0275listener("ngSubmit", function WarehousesComponent_div_7_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitEdit());
    });
    \u0275\u0275elementStart(6, "div", 18)(7, "div", 28)(8, "label", 20);
    \u0275\u0275text(9, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 28)(12, "label", 20);
    \u0275\u0275text(13, "Location");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 28)(16, "label", 20);
    \u0275\u0275text(17, "Capacity (Ton)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "input", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 28)(20, "label", 20);
    \u0275\u0275text(21, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "select", 30)(23, "option", 31);
    \u0275\u0275text(24, "ACTIVE");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "option", 32);
    \u0275\u0275text(26, "INACTIVE");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "option", 33);
    \u0275\u0275text(28, "MAINTENANCE");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(29, "div", 24)(30, "button", 25);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "button", 26);
    \u0275\u0275listener("click", function WarehousesComponent_div_7_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275text(33, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Edit Warehouse #", ctx_r1.editingId, "");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.editForm);
    \u0275\u0275advance(25);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.saving ? "Saving..." : "Save");
  }
}
function WarehousesComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275element(1, "i", 35);
    \u0275\u0275text(2, " Loading warehouses...");
    \u0275\u0275elementEnd();
  }
}
function WarehousesComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275text(1, "No warehouses yet. Click ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3, "New Warehouse");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " to add one.");
    \u0275\u0275elementEnd();
  }
}
function WarehousesComponent_div_12_tr_21_Template(rf, ctx) {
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
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 40)(13, "div", 41);
    \u0275\u0275element(14, "div", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "small", 34);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "td")(18, "span", 43);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "td", 38)(21, "button", 44);
    \u0275\u0275listener("click", function WarehousesComponent_div_12_tr_21_Template_button_click_21_listener() {
      const w_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openEdit(w_r6));
    });
    \u0275\u0275element(22, "i", 45);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const w_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", w_r6.warehouseId, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(w_r6.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(w_r6.location);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", w_r6.capacityTon, " ton");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", w_r6.occupiedSlots, " / ", w_r6.totalSlots, "");
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("width", ctx_r1.utilization(w_r6), "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.utilization(w_r6), "%");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.statusBadge(w_r6.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(w_r6.status);
  }
}
function WarehousesComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36)(1, "table", 37)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Location");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Capacity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Slots");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Utilization");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th", 38);
    \u0275\u0275text(19, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "tbody");
    \u0275\u0275template(21, WarehousesComponent_div_12_tr_21_Template, 23, 11, "tr", 39);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(21);
    \u0275\u0275property("ngForOf", ctx_r1.warehouses);
  }
}
var WarehousesComponent = class _WarehousesComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.warehouseService = inject(WarehouseService);
    this.warehouses = [];
    this.loading = false;
    this.saving = false;
    this.error = "";
    this.success = "";
    this.mode = "none";
    this.editingId = null;
    this.createForm = this.fb.group({
      name: ["", Validators.required],
      location: ["", Validators.required],
      capacityTon: [0, [Validators.required, Validators.min(0.1)]]
    });
    this.editForm = this.fb.group({
      name: ["", Validators.required],
      location: ["", Validators.required],
      capacityTon: [0, [Validators.required, Validators.min(0.1)]],
      status: ["ACTIVE"]
    });
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    this.warehouseService.list().subscribe({
      next: (list) => {
        this.warehouses = list || [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load warehouses";
      }
    });
  }
  openCreate() {
    this.mode = "create";
    this.editingId = null;
    this.error = "";
    this.success = "";
    this.createForm.reset({ name: "", location: "", capacityTon: 0 });
  }
  submitCreate() {
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    const v = this.createForm.value;
    this.warehouseService.create({ name: v.name, location: v.location, capacityTon: Number(v.capacityTon) }).subscribe({
      next: () => {
        this.saving = false;
        this.mode = "none";
        this.success = "Warehouse created";
        this.load();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Create failed";
      }
    });
  }
  openEdit(w) {
    this.mode = "edit";
    this.editingId = w.warehouseId;
    this.error = "";
    this.success = "";
    this.editForm.patchValue({ name: w.name, location: w.location, capacityTon: w.capacityTon, status: w.status });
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
    this.warehouseService.update(this.editingId, {
      name: v.name,
      location: v.location,
      capacityTon: Number(v.capacityTon),
      status: v.status
    }).subscribe({
      next: () => {
        this.saving = false;
        this.mode = "none";
        this.success = "Warehouse updated";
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
  utilization(w) {
    return w.totalSlots > 0 ? Math.round(w.occupiedSlots / w.totalSlots * 100) : 0;
  }
  statusBadge(s) {
    switch ((s || "").toUpperCase()) {
      case "ACTIVE":
        return "bg-success";
      case "INACTIVE":
        return "bg-secondary";
      case "MAINTENANCE":
        return "bg-warning text-dark";
      default:
        return "bg-secondary";
    }
  }
  static {
    this.\u0275fac = function WarehousesComponent_Factory(t) {
      return new (t || _WarehousesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WarehousesComponent, selectors: [["app-warehouses"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 13, vars: 8, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], ["class", "btn btn-success", 3, "click", 4, "ngIf"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "alert alert-success py-2 small", 4, "ngIf"], ["class", "card shadow-sm mb-3", 4, "ngIf"], [1, "card", "shadow-sm"], [1, "card-body"], ["class", "text-muted", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "btn", "btn-success", 3, "click"], [1, "bi", "bi-plus-circle"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-success", "py-2", "small"], [1, "card", "shadow-sm", "mb-3"], [1, "card-title"], [1, "bi", "bi-plus-circle", "text-success"], [3, "ngSubmit", "formGroup"], [1, "row", "g-2"], [1, "col-md-4"], [1, "form-label"], ["formControlName", "name", "placeholder", "e.g. Central Cold Store", 1, "form-control"], ["formControlName", "location", 1, "form-control"], ["type", "number", "formControlName", "capacityTon", "min", "0.1", "step", "0.1", 1, "form-control"], [1, "mt-3"], [1, "btn", "btn-primary", "me-2", 3, "disabled"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], [1, "bi", "bi-pencil", "text-primary"], [1, "col-md-3"], ["formControlName", "name", 1, "form-control"], ["formControlName", "status", 1, "form-select"], ["value", "ACTIVE"], ["value", "INACTIVE"], ["value", "MAINTENANCE"], [1, "text-muted"], [1, "bi", "bi-arrow-clockwise"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle"], [1, "text-end"], [4, "ngFor", "ngForOf"], [2, "min-width", "120px"], [1, "progress", 2, "height", "8px"], [1, "progress-bar", "bg-success"], [1, "badge", 3, "ngClass"], ["title", "Edit", 1, "btn", "btn-sm", "btn-outline-primary", 3, "click"], [1, "bi", "bi-pencil"]], template: function WarehousesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "Warehouses");
        \u0275\u0275elementEnd();
        \u0275\u0275template(3, WarehousesComponent_button_3_Template, 3, 0, "button", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, WarehousesComponent_div_4_Template, 2, 1, "div", 3)(5, WarehousesComponent_div_5_Template, 2, 1, "div", 4)(6, WarehousesComponent_div_6_Template, 24, 3, "div", 5)(7, WarehousesComponent_div_7_Template, 34, 4, "div", 5);
        \u0275\u0275elementStart(8, "div", 6)(9, "div", 7);
        \u0275\u0275template(10, WarehousesComponent_div_10_Template, 3, 0, "div", 8)(11, WarehousesComponent_div_11_Template, 5, 0, "div", 8)(12, WarehousesComponent_div_12_Template, 22, 1, "div", 9);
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
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.warehouses.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.warehouses.length > 0);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WarehousesComponent, { className: "WarehousesComponent", filePath: "src\\app\\features\\warehouse\\warehouses\\warehouses.component.ts", lineNumber: 15 });
})();
export {
  WarehousesComponent
};
//# sourceMappingURL=chunk-XH4WVEXD.js.map
