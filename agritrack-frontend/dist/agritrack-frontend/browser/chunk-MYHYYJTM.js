import {
  WarehouseService
} from "./chunk-S4QLPCE4.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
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
import "./chunk-EZ2KDHHB.js";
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
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-QYBCP5YR.js";

// src/app/features/warehouse/slots/slots.component.ts
function SlotsComponent_option_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const w_r1 = ctx.$implicit;
    \u0275\u0275property("ngValue", w_r1.warehouseId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", w_r1.name, " (#", w_r1.warehouseId, ")");
  }
}
function SlotsComponent_button_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 14);
    \u0275\u0275listener("click", function SlotsComponent_button_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openCreate());
    });
    \u0275\u0275element(1, "i", 15);
    \u0275\u0275text(2, " New Slot ");
    \u0275\u0275elementEnd();
  }
}
function SlotsComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.error);
  }
}
function SlotsComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.success);
  }
}
function SlotsComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "i", 19);
    \u0275\u0275text(2, " Loading warehouses...");
    \u0275\u0275elementEnd();
  }
}
function SlotsComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275element(1, "i", 21);
    \u0275\u0275text(2, " No warehouses configured yet. Please ask an administrator to add a warehouse first.\n");
    \u0275\u0275elementEnd();
  }
}
function SlotsComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23)(2, "h5", 24);
    \u0275\u0275element(3, "i", 25);
    \u0275\u0275text(4, " New Slot");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 26);
    \u0275\u0275listener("ngSubmit", function SlotsComponent_div_13_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.submitCreate());
    });
    \u0275\u0275elementStart(6, "div", 27)(7, "div", 28)(8, "label", 29);
    \u0275\u0275text(9, "Slot Code");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 28)(12, "label", 29);
    \u0275\u0275text(13, "Capacity (Kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 32)(16, "button", 33);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 34);
    \u0275\u0275listener("click", function SlotsComponent_div_13_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.cancel());
    });
    \u0275\u0275text(19, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r2.createForm);
    \u0275\u0275advance(11);
    \u0275\u0275property("disabled", ctx_r2.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.saving ? "Creating..." : "Create");
  }
}
function SlotsComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23)(2, "h5", 24);
    \u0275\u0275element(3, "i", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 26);
    \u0275\u0275listener("ngSubmit", function SlotsComponent_div_14_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.submitEdit());
    });
    \u0275\u0275elementStart(6, "div", 27)(7, "div", 36)(8, "label", 29);
    \u0275\u0275text(9, "Slot Code");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 36)(12, "label", 29);
    \u0275\u0275text(13, "Capacity (Kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 36)(16, "label", 29);
    \u0275\u0275text(17, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "select", 38)(19, "option", 39);
    \u0275\u0275text(20, "AVAILABLE");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "option", 40);
    \u0275\u0275text(22, "OCCUPIED");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "option", 41);
    \u0275\u0275text(24, "MAINTENANCE");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "option", 42);
    \u0275\u0275text(26, "OUT_OF_SERVICE");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(27, "div", 32)(28, "button", 33);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "button", 34);
    \u0275\u0275listener("click", function SlotsComponent_div_14_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.cancel());
    });
    \u0275\u0275text(31, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Edit Slot #", ctx_r2.editingId, "");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r2.editForm);
    \u0275\u0275advance(23);
    \u0275\u0275property("disabled", ctx_r2.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.saving ? "Saving..." : "Save");
  }
}
function SlotsComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23)(2, "h5", 24);
    \u0275\u0275element(3, "i", 43);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 26);
    \u0275\u0275listener("ngSubmit", function SlotsComponent_div_15_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.submitAssign());
    });
    \u0275\u0275elementStart(6, "div", 27)(7, "div", 36)(8, "label", 29);
    \u0275\u0275text(9, "Consignment ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 44);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 32)(12, "button", 33);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 34);
    \u0275\u0275listener("click", function SlotsComponent_div_15_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.cancel());
    });
    \u0275\u0275text(15, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Assign Slot #", ctx_r2.editingId, " to Consignment");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r2.assignForm);
    \u0275\u0275advance(7);
    \u0275\u0275property("disabled", ctx_r2.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.saving ? "Assigning..." : "Assign");
  }
}
function SlotsComponent_div_16_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "i", 19);
    \u0275\u0275text(2, " Loading slots...");
    \u0275\u0275elementEnd();
  }
}
function SlotsComponent_div_16_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275text(1, "No slots in this warehouse yet.");
    \u0275\u0275elementEnd();
  }
}
function SlotsComponent_div_16_div_4_tr_17_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("#", s_r8.occupiedByConsignmentId, "");
  }
}
function SlotsComponent_div_16_div_4_tr_17_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function SlotsComponent_div_16_div_4_tr_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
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
    \u0275\u0275template(9, SlotsComponent_div_16_div_4_tr_17_span_9_Template, 2, 1, "span", 51)(10, SlotsComponent_div_16_div_4_tr_17_span_10_Template, 2, 0, "span", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td")(12, "span", 52);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td", 49)(15, "button", 53);
    \u0275\u0275listener("click", function SlotsComponent_div_16_div_4_tr_17_Template_button_click_15_listener() {
      const s_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openEdit(s_r8));
    });
    \u0275\u0275element(16, "i", 54);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 55);
    \u0275\u0275listener("click", function SlotsComponent_div_16_div_4_tr_17_Template_button_click_17_listener() {
      const s_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openAssign(s_r8));
    });
    \u0275\u0275element(18, "i", 56);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const s_r8 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", s_r8.slotId, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(s_r8.slotCode);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r8.capacityKg);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", s_r8.occupiedByConsignmentId);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !s_r8.occupiedByConsignmentId);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.slotBadge(s_r8.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r8.status);
  }
}
function SlotsComponent_div_16_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47)(1, "table", 48)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Slot Code");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Capacity (Kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Occupied by Consignment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 49);
    \u0275\u0275text(15, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275template(17, SlotsComponent_div_16_div_4_tr_17_Template, 19, 7, "tr", 50);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(17);
    \u0275\u0275property("ngForOf", ctx_r2.slots);
  }
}
function SlotsComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45)(1, "div", 23);
    \u0275\u0275template(2, SlotsComponent_div_16_div_2_Template, 3, 0, "div", 9)(3, SlotsComponent_div_16_div_3_Template, 2, 0, "div", 9)(4, SlotsComponent_div_16_div_4_Template, 18, 1, "div", 46);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.loadingSlots);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.loadingSlots && ctx_r2.slots.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.loadingSlots && ctx_r2.slots.length > 0);
  }
}
var SlotsComponent = class _SlotsComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.warehouseService = inject(WarehouseService);
    this.warehouses = [];
    this.slots = [];
    this.selectedWarehouseId = null;
    this.loading = false;
    this.loadingSlots = false;
    this.saving = false;
    this.error = "";
    this.success = "";
    this.mode = "none";
    this.editingId = null;
    this.createForm = this.fb.group({
      slotCode: ["", Validators.required],
      capacityKg: [0, [Validators.required, Validators.min(0.1)]]
    });
    this.editForm = this.fb.group({
      slotCode: ["", Validators.required],
      capacityKg: [0, [Validators.required, Validators.min(0.1)]],
      status: ["AVAILABLE"]
    });
    this.assignForm = this.fb.group({
      consignmentId: [0, [Validators.required, Validators.min(1)]]
    });
  }
  ngOnInit() {
    this.loading = true;
    this.warehouseService.list().subscribe({
      next: (list) => {
        this.warehouses = list || [];
        this.loading = false;
        if (this.warehouses.length > 0) {
          this.selectWarehouse(this.warehouses[0].warehouseId);
        }
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load warehouses";
      }
    });
  }
  selectWarehouse(id) {
    this.selectedWarehouseId = Number(id);
    this.mode = "none";
    this.error = "";
    this.success = "";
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
      },
      error: (err) => {
        this.loadingSlots = false;
        this.error = err?.error?.message || "Failed to load slots";
      }
    });
  }
  openCreate() {
    this.mode = "create";
    this.editingId = null;
    this.error = "";
    this.success = "";
    this.createForm.reset({ slotCode: "", capacityKg: 0 });
  }
  submitCreate() {
    if (this.selectedWarehouseId == null)
      return;
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    const v = this.createForm.value;
    this.warehouseService.createSlot(this.selectedWarehouseId, {
      slotCode: v.slotCode,
      capacityKg: Number(v.capacityKg)
    }).subscribe({
      next: () => {
        this.saving = false;
        this.mode = "none";
        this.success = "Slot created";
        this.loadSlots();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Create failed";
      }
    });
  }
  openEdit(s) {
    this.mode = "edit";
    this.editingId = s.slotId;
    this.error = "";
    this.success = "";
    this.editForm.patchValue({ slotCode: s.slotCode, capacityKg: s.capacityKg, status: s.status });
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
    this.warehouseService.updateSlot(this.editingId, {
      slotCode: v.slotCode,
      capacityKg: Number(v.capacityKg),
      status: v.status
    }).subscribe({
      next: () => {
        this.saving = false;
        this.mode = "none";
        this.success = "Slot updated";
        this.loadSlots();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Update failed";
      }
    });
  }
  openAssign(s) {
    this.mode = "assign";
    this.editingId = s.slotId;
    this.error = "";
    this.success = "";
    this.assignForm.reset({ consignmentId: 0 });
  }
  submitAssign() {
    if (this.editingId == null)
      return;
    if (this.assignForm.invalid) {
      this.assignForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.warehouseService.assignSlot(this.editingId, { consignmentId: Number(this.assignForm.value.consignmentId) }).subscribe({
      next: () => {
        this.saving = false;
        this.mode = "none";
        this.success = "Slot assigned to consignment";
        this.loadSlots();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Assign failed";
      }
    });
  }
  cancel() {
    this.mode = "none";
    this.editingId = null;
    this.error = "";
    this.success = "";
  }
  slotBadge(s) {
    switch ((s || "").toUpperCase()) {
      case "AVAILABLE":
        return "bg-success";
      case "OCCUPIED":
        return "bg-primary";
      case "MAINTENANCE":
        return "bg-warning text-dark";
      case "OUT_OF_SERVICE":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  }
  static {
    this.\u0275fac = function SlotsComponent_Factory(t) {
      return new (t || _SlotsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SlotsComponent, selectors: [["app-slots"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 17, vars: 11, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center", "flex-wrap", "gap-2"], [1, "page-title", "mb-0"], [1, "d-flex", "gap-2", "align-items-center"], [1, "form-label", "mb-0", "me-1"], ["name", "warehousePicker", 1, "form-select", "form-select-sm", 2, "min-width", "240px", 3, "ngModelChange", "ngModel"], [3, "ngValue", 4, "ngFor", "ngForOf"], ["class", "btn btn-success btn-sm", 3, "click", 4, "ngIf"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "alert alert-success py-2 small", 4, "ngIf"], ["class", "text-muted", 4, "ngIf"], ["class", "alert alert-warning", 4, "ngIf"], ["class", "card shadow-sm mb-3", 4, "ngIf"], ["class", "card shadow-sm", 4, "ngIf"], [3, "ngValue"], [1, "btn", "btn-success", "btn-sm", 3, "click"], [1, "bi", "bi-plus-circle"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-success", "py-2", "small"], [1, "text-muted"], [1, "bi", "bi-arrow-clockwise"], [1, "alert", "alert-warning"], [1, "bi", "bi-exclamation-circle"], [1, "card", "shadow-sm", "mb-3"], [1, "card-body"], [1, "card-title"], [1, "bi", "bi-plus-circle", "text-success"], [3, "ngSubmit", "formGroup"], [1, "row", "g-2"], [1, "col-md-6"], [1, "form-label"], ["formControlName", "slotCode", "placeholder", "e.g. A1-01", 1, "form-control"], ["type", "number", "formControlName", "capacityKg", "min", "0.1", "step", "0.1", 1, "form-control"], [1, "mt-3"], [1, "btn", "btn-primary", "me-2", 3, "disabled"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], [1, "bi", "bi-pencil", "text-primary"], [1, "col-md-4"], ["formControlName", "slotCode", 1, "form-control"], ["formControlName", "status", 1, "form-select"], ["value", "AVAILABLE"], ["value", "OCCUPIED"], ["value", "MAINTENANCE"], ["value", "OUT_OF_SERVICE"], [1, "bi", "bi-link-45deg", "text-info"], ["type", "number", "formControlName", "consignmentId", "min", "1", 1, "form-control"], [1, "card", "shadow-sm"], ["class", "table-responsive", 4, "ngIf"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle"], [1, "text-end"], [4, "ngFor", "ngForOf"], [4, "ngIf"], [1, "badge", 3, "ngClass"], ["title", "Edit", 1, "btn", "btn-sm", "btn-outline-primary", "me-1", 3, "click"], [1, "bi", "bi-pencil"], ["title", "Assign consignment", 1, "btn", "btn-sm", "btn-outline-info", 3, "click"], [1, "bi", "bi-link-45deg"]], template: function SlotsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "Storage Slots");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 2)(4, "label", 3);
        \u0275\u0275text(5, "Warehouse:");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "select", 4);
        \u0275\u0275listener("ngModelChange", function SlotsComponent_Template_select_ngModelChange_6_listener($event) {
          return ctx.selectWarehouse($event);
        });
        \u0275\u0275template(7, SlotsComponent_option_7_Template, 2, 3, "option", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275template(8, SlotsComponent_button_8_Template, 3, 0, "button", 6);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(9, SlotsComponent_div_9_Template, 2, 1, "div", 7)(10, SlotsComponent_div_10_Template, 2, 1, "div", 8)(11, SlotsComponent_div_11_Template, 3, 0, "div", 9)(12, SlotsComponent_div_12_Template, 3, 0, "div", 10)(13, SlotsComponent_div_13_Template, 20, 3, "div", 11)(14, SlotsComponent_div_14_Template, 32, 4, "div", 11)(15, SlotsComponent_div_15_Template, 16, 4, "div", 11)(16, SlotsComponent_div_16_Template, 5, 3, "div", 12);
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("ngModel", ctx.selectedWarehouseId);
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.warehouses);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.selectedWarehouseId != null && ctx.mode === "none");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.success);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.warehouses.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode === "create");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode === "edit");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode === "assign");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.selectedWarehouseId != null);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName, FormsModule, NgModel], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SlotsComponent, { className: "SlotsComponent", filePath: "src\\app\\features\\warehouse\\slots\\slots.component.ts", lineNumber: 16 });
})();
export {
  SlotsComponent
};
//# sourceMappingURL=chunk-MYHYYJTM.js.map
