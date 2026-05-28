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

// src/app/features/warehouse/movements/movements.component.ts
function MovementsComponent_option_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 14);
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
function MovementsComponent_button_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 15);
    \u0275\u0275listener("click", function MovementsComponent_button_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openCreate());
    });
    \u0275\u0275element(1, "i", 16);
    \u0275\u0275text(2, " New Movement ");
    \u0275\u0275elementEnd();
  }
}
function MovementsComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.error);
  }
}
function MovementsComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.success);
  }
}
function MovementsComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275element(1, "i", 20);
    \u0275\u0275text(2, " Loading warehouses...");
    \u0275\u0275elementEnd();
  }
}
function MovementsComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275element(1, "i", 22);
    \u0275\u0275text(2, " No warehouses configured yet. Please ask an administrator to add a warehouse first.\n");
    \u0275\u0275elementEnd();
  }
}
function MovementsComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275element(1, "i", 24);
    \u0275\u0275text(2, " Recording a movement instantly transfers the consignment: the ");
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4, "From");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " slot becomes AVAILABLE and the ");
    \u0275\u0275elementStart(6, "strong");
    \u0275\u0275text(7, "To");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, " slot becomes OCCUPIED. The full history is shown below.\n");
    \u0275\u0275elementEnd();
  }
}
function MovementsComponent_div_14_option_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r5 = ctx.$implicit;
    \u0275\u0275property("ngValue", s_r5.slotId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3("", s_r5.slotCode, " (#", s_r5.slotId, ") \u2014 ", s_r5.status, "");
  }
}
function MovementsComponent_div_14_option_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r6 = ctx.$implicit;
    \u0275\u0275property("ngValue", s_r6.slotId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3("", s_r6.slotCode, " (#", s_r6.slotId, ") \u2014 ", s_r6.status, "");
  }
}
function MovementsComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25)(1, "div", 26)(2, "h5", 27);
    \u0275\u0275element(3, "i", 28);
    \u0275\u0275text(4, " Record Stock Movement");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 29);
    \u0275\u0275text(6, " A movement transfers a consignment from one slot to another. The ");
    \u0275\u0275elementStart(7, "strong");
    \u0275\u0275text(8, "From");
    \u0275\u0275elementEnd();
    \u0275\u0275text(9, " slot becomes ");
    \u0275\u0275elementStart(10, "code");
    \u0275\u0275text(11, "AVAILABLE");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12, " and the ");
    \u0275\u0275elementStart(13, "strong");
    \u0275\u0275text(14, "To");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15, " slot becomes ");
    \u0275\u0275elementStart(16, "code");
    \u0275\u0275text(17, "OCCUPIED");
    \u0275\u0275elementEnd();
    \u0275\u0275text(18, ". Both slots are required. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "form", 30);
    \u0275\u0275listener("ngSubmit", function MovementsComponent_div_14_Template_form_ngSubmit_19_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.submitCreate());
    });
    \u0275\u0275elementStart(20, "div", 31)(21, "div", 32)(22, "label", 33);
    \u0275\u0275text(23, "Consignment ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(24, "input", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 32)(26, "label", 33);
    \u0275\u0275text(27, "Quantity (Kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(28, "input", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 32)(30, "label", 33);
    \u0275\u0275text(31, "Reason");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "select", 36)(33, "option", 37);
    \u0275\u0275text(34, "TRANSFER");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "option", 38);
    \u0275\u0275text(36, "QUALITY_CHECK");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "option", 39);
    \u0275\u0275text(38, "SPOILAGE");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "option", 40);
    \u0275\u0275text(40, "REORGANIZATION");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(41, "div", 41)(42, "div", 42)(43, "label", 33);
    \u0275\u0275text(44, "From Slot ");
    \u0275\u0275elementStart(45, "span", 43);
    \u0275\u0275text(46, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "select", 44)(48, "option", 45);
    \u0275\u0275text(49, "\u2014 pick a source slot \u2014");
    \u0275\u0275elementEnd();
    \u0275\u0275template(50, MovementsComponent_div_14_option_50_Template, 2, 4, "option", 5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "div", 42)(52, "label", 33);
    \u0275\u0275text(53, "To Slot ");
    \u0275\u0275elementStart(54, "span", 43);
    \u0275\u0275text(55, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "select", 46)(57, "option", 45);
    \u0275\u0275text(58, "\u2014 pick a destination slot \u2014");
    \u0275\u0275elementEnd();
    \u0275\u0275template(59, MovementsComponent_div_14_option_59_Template, 2, 4, "option", 5);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(60, "div", 47)(61, "button", 48);
    \u0275\u0275text(62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "button", 49);
    \u0275\u0275listener("click", function MovementsComponent_div_14_Template_button_click_63_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.cancel());
    });
    \u0275\u0275text(64, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(19);
    \u0275\u0275property("formGroup", ctx_r2.createForm);
    \u0275\u0275advance(29);
    \u0275\u0275property("ngValue", null);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.slots);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngValue", null);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.slots);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.saving ? "Saving..." : "Record Movement");
  }
}
function MovementsComponent_div_15_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275element(1, "i", 20);
    \u0275\u0275text(2, " Loading movements...");
    \u0275\u0275elementEnd();
  }
}
function MovementsComponent_div_15_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1, "No stock movements yet for this warehouse.");
    \u0275\u0275elementEnd();
  }
}
function MovementsComponent_div_15_div_4_tr_21_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r7.fromSlotCode);
  }
}
function MovementsComponent_div_15_div_4_tr_21_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function MovementsComponent_div_15_div_4_tr_21_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r7.toSlotCode);
  }
}
function MovementsComponent_div_15_div_4_tr_21_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function MovementsComponent_div_15_div_4_tr_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275template(6, MovementsComponent_div_15_div_4_tr_21_span_6_Template, 2, 1, "span", 55)(7, MovementsComponent_div_15_div_4_tr_21_span_7_Template, 2, 0, "span", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275template(9, MovementsComponent_div_15_div_4_tr_21_span_9_Template, 2, 1, "span", 55)(10, MovementsComponent_div_15_div_4_tr_21_span_10_Template, 2, 0, "span", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td")(14, "span", 56);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "td")(17, "small");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "td")(20, "small", 19);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "date");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const m_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", m_r7.movementId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", m_r7.consignmentId, "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", m_r7.fromSlotCode);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !m_r7.fromSlotCode);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", m_r7.toSlotCode);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !m_r7.toSlotCode);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r7.quantityKg);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.reasonBadge(m_r7.reason));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r7.reason);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(m_r7.movedBy);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(22, 11, m_r7.movedAt, "medium"));
  }
}
function MovementsComponent_div_15_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52)(1, "table", 53)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Consignment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "From");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "To");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Quantity (Kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Reason");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Moved By");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th");
    \u0275\u0275text(19, "Moved At");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "tbody");
    \u0275\u0275template(21, MovementsComponent_div_15_div_4_tr_21_Template, 23, 14, "tr", 54);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(21);
    \u0275\u0275property("ngForOf", ctx_r2.movements);
  }
}
function MovementsComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50)(1, "div", 26);
    \u0275\u0275template(2, MovementsComponent_div_15_div_2_Template, 3, 0, "div", 9)(3, MovementsComponent_div_15_div_3_Template, 2, 0, "div", 9)(4, MovementsComponent_div_15_div_4_Template, 22, 1, "div", 51);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.loadingMovements);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.loadingMovements && ctx_r2.movements.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.loadingMovements && ctx_r2.movements.length > 0);
  }
}
var MovementsComponent = class _MovementsComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.warehouseService = inject(WarehouseService);
    this.auth = inject(AuthService);
    this.warehouses = [];
    this.slots = [];
    this.movements = [];
    this.selectedWarehouseId = null;
    this.loading = false;
    this.loadingMovements = false;
    this.saving = false;
    this.error = "";
    this.success = "";
    this.showCreate = false;
    this.user = this.auth.currentUser();
    this.createForm = this.fb.group({
      consignmentId: [0, [Validators.required, Validators.min(1)]],
      fromSlotId: [null, Validators.required],
      toSlotId: [null, Validators.required],
      quantityKg: [0, [Validators.required, Validators.min(0.1)]],
      reason: ["TRANSFER", Validators.required]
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
    this.showCreate = false;
    this.error = "";
    this.success = "";
    this.warehouseService.listSlots(this.selectedWarehouseId).subscribe({
      next: (list) => {
        this.slots = list || [];
      },
      error: () => {
        this.slots = [];
      }
    });
    this.loadMovements();
  }
  loadMovements() {
    if (this.selectedWarehouseId == null)
      return;
    this.loadingMovements = true;
    this.warehouseService.listMovements(this.selectedWarehouseId).subscribe({
      next: (list) => {
        this.movements = list || [];
        this.loadingMovements = false;
      },
      error: (err) => {
        this.loadingMovements = false;
        this.error = err?.error?.message || "Failed to load movements";
      }
    });
  }
  openCreate() {
    this.showCreate = true;
    this.error = "";
    this.success = "";
    this.createForm.reset({ consignmentId: 0, fromSlotId: null, toSlotId: null, quantityKg: 0, reason: "INBOUND" });
  }
  submitCreate() {
    if (this.selectedWarehouseId == null || !this.user)
      return;
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    const v = this.createForm.value;
    this.warehouseService.createMovement(this.selectedWarehouseId, {
      consignmentId: Number(v.consignmentId),
      fromSlotId: v.fromSlotId ? Number(v.fromSlotId) : null,
      toSlotId: v.toSlotId ? Number(v.toSlotId) : null,
      quantityKg: Number(v.quantityKg),
      reason: v.reason,
      movedBy: this.user.email
    }).subscribe({
      next: () => {
        this.saving = false;
        this.showCreate = false;
        this.success = "Stock movement recorded";
        this.loadMovements();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Recording failed";
      }
    });
  }
  cancel() {
    this.showCreate = false;
    this.error = "";
    this.success = "";
  }
  reasonBadge(r) {
    switch ((r || "").toUpperCase()) {
      case "INBOUND":
        return "bg-success";
      case "OUTBOUND":
        return "bg-primary";
      case "TRANSFER":
        return "bg-info text-dark";
      case "QUALITY_CHECK":
        return "bg-warning text-dark";
      case "SPOILAGE":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  }
  static {
    this.\u0275fac = function MovementsComponent_Factory(t) {
      return new (t || _MovementsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MovementsComponent, selectors: [["app-movements"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 16, vars: 10, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center", "flex-wrap", "gap-2"], [1, "page-title", "mb-0"], [1, "d-flex", "gap-2", "align-items-center"], [1, "form-label", "mb-0", "me-1"], ["name", "whp", 1, "form-select", "form-select-sm", 2, "min-width", "240px", 3, "ngModelChange", "ngModel"], [3, "ngValue", 4, "ngFor", "ngForOf"], ["class", "btn btn-success btn-sm", 3, "click", 4, "ngIf"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "alert alert-success py-2 small", 4, "ngIf"], ["class", "text-muted", 4, "ngIf"], ["class", "alert alert-warning", 4, "ngIf"], ["class", "alert alert-info py-2 small", 4, "ngIf"], ["class", "card shadow-sm mb-3", 4, "ngIf"], ["class", "card shadow-sm", 4, "ngIf"], [3, "ngValue"], [1, "btn", "btn-success", "btn-sm", 3, "click"], [1, "bi", "bi-plus-circle"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-success", "py-2", "small"], [1, "text-muted"], [1, "bi", "bi-arrow-clockwise"], [1, "alert", "alert-warning"], [1, "bi", "bi-exclamation-circle"], [1, "alert", "alert-info", "py-2", "small"], [1, "bi", "bi-info-circle"], [1, "card", "shadow-sm", "mb-3"], [1, "card-body"], [1, "card-title"], [1, "bi", "bi-arrow-left-right", "text-success"], [1, "text-muted", "small"], [3, "ngSubmit", "formGroup"], [1, "row", "g-2"], [1, "col-md-3"], [1, "form-label"], ["type", "number", "formControlName", "consignmentId", "min", "1", 1, "form-control"], ["type", "number", "formControlName", "quantityKg", "min", "0.1", "step", "0.1", 1, "form-control"], ["formControlName", "reason", 1, "form-select"], ["value", "TRANSFER"], ["value", "QUALITY_CHECK"], ["value", "SPOILAGE"], ["value", "REORGANIZATION"], [1, "row", "g-2", "mt-1"], [1, "col-md-6"], [1, "text-danger"], ["formControlName", "fromSlotId", 1, "form-select"], ["disabled", "", 3, "ngValue"], ["formControlName", "toSlotId", 1, "form-select"], [1, "mt-3"], [1, "btn", "btn-primary", "me-2", 3, "disabled"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], [1, "card", "shadow-sm"], ["class", "table-responsive", 4, "ngIf"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle"], [4, "ngFor", "ngForOf"], [4, "ngIf"], [1, "badge", 3, "ngClass"]], template: function MovementsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "Stock Movements");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 2)(4, "label", 3);
        \u0275\u0275text(5, "Warehouse:");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "select", 4);
        \u0275\u0275listener("ngModelChange", function MovementsComponent_Template_select_ngModelChange_6_listener($event) {
          return ctx.selectWarehouse($event);
        });
        \u0275\u0275template(7, MovementsComponent_option_7_Template, 2, 3, "option", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275template(8, MovementsComponent_button_8_Template, 3, 0, "button", 6);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(9, MovementsComponent_div_9_Template, 2, 1, "div", 7)(10, MovementsComponent_div_10_Template, 2, 1, "div", 8)(11, MovementsComponent_div_11_Template, 3, 0, "div", 9)(12, MovementsComponent_div_12_Template, 3, 0, "div", 10)(13, MovementsComponent_div_13_Template, 9, 0, "div", 11)(14, MovementsComponent_div_14_Template, 65, 7, "div", 12)(15, MovementsComponent_div_15_Template, 5, 3, "div", 13);
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("ngModel", ctx.selectedWarehouseId);
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.warehouses);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.selectedWarehouseId != null && !ctx.showCreate);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.success);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.warehouses.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.warehouses.length > 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.showCreate);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.selectedWarehouseId != null);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DatePipe, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName, FormsModule, NgModel], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MovementsComponent, { className: "MovementsComponent", filePath: "src\\app\\features\\warehouse\\movements\\movements.component.ts", lineNumber: 17 });
})();
export {
  MovementsComponent
};
//# sourceMappingURL=chunk-XJ7VBAYS.js.map
