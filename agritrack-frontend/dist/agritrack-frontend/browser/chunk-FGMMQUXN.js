import {
  ConsignmentService
} from "./chunk-4SCQPHS4.js";
import {
  FarmerService
} from "./chunk-F7XGY2JV.js";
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
import {
  RouterLink
} from "./chunk-EZ2KDHHB.js";
import "./chunk-UNDL5YA3.js";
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

// src/app/core/models/consignment.model.ts
var CONSIGNMENT_STATUSES = [
  "CREATED",
  "IN_TRANSIT",
  "AT_WAREHOUSE",
  "INSPECTED",
  "SPOILED",
  "DELIVERED",
  "CLOSED"
];

// src/app/features/farmer/consignments/consignments.component.ts
function ConsignmentsComponent_button_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 15);
    \u0275\u0275listener("click", function ConsignmentsComponent_button_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openCreate());
    });
    \u0275\u0275element(1, "i", 16);
    \u0275\u0275text(2, " New Consignment ");
    \u0275\u0275elementEnd();
  }
}
function ConsignmentsComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275element(1, "i", 18);
    \u0275\u0275elementStart(2, "div", 19)(3, "strong");
    \u0275\u0275text(4, "Profile required");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 20);
    \u0275\u0275text(6, "Complete your farmer profile before creating consignments.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "a", 21);
    \u0275\u0275text(8, " Go to Profile ");
    \u0275\u0275element(9, "i", 22);
    \u0275\u0275elementEnd()();
  }
}
function ConsignmentsComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275element(1, "i", 24);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.error, "\n");
  }
}
function ConsignmentsComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275element(1, "i", 26);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.success, "\n");
  }
}
function ConsignmentsComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27)(1, "div", 28)(2, "div", 29);
    \u0275\u0275element(3, "i", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "h5", 31);
    \u0275\u0275text(6, "New Consignment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small", 5);
    \u0275\u0275text(8, "Add a new produce shipment");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 32)(10, "form", 33);
    \u0275\u0275listener("ngSubmit", function ConsignmentsComponent_div_13_Template_form_ngSubmit_10_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitCreate());
    });
    \u0275\u0275elementStart(11, "div", 34)(12, "div", 35)(13, "label", 36);
    \u0275\u0275element(14, "i", 37);
    \u0275\u0275text(15, " Produce Type ");
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "input", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 35)(18, "label", 36);
    \u0275\u0275element(19, "i", 39);
    \u0275\u0275text(20, " Quantity (Kg) ");
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "input", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 35)(23, "label", 36);
    \u0275\u0275element(24, "i", 41);
    \u0275\u0275text(25, " Harvest Date ");
    \u0275\u0275elementEnd();
    \u0275\u0275element(26, "input", 42);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 43)(28, "button", 44);
    \u0275\u0275element(29, "i", 45);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "button", 46);
    \u0275\u0275listener("click", function ConsignmentsComponent_div_13_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275element(32, "i", 47);
    \u0275\u0275text(33, " Cancel ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275property("formGroup", ctx_r1.createForm);
    \u0275\u0275advance(18);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.saving ? "Creating..." : "Create Consignment", " ");
  }
}
function ConsignmentsComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 48)(1, "div", 28)(2, "div", 49);
    \u0275\u0275element(3, "i", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "h5", 31);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small", 5);
    \u0275\u0275text(8, "Update consignment details");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 32)(10, "form", 33);
    \u0275\u0275listener("ngSubmit", function ConsignmentsComponent_div_14_Template_form_ngSubmit_10_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitEdit());
    });
    \u0275\u0275elementStart(11, "div", 34)(12, "div", 35)(13, "label", 36);
    \u0275\u0275text(14, "Produce Type");
    \u0275\u0275elementEnd();
    \u0275\u0275element(15, "input", 51);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 35)(17, "label", 36);
    \u0275\u0275text(18, "Quantity (Kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "input", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 35)(21, "label", 36);
    \u0275\u0275text(22, "Harvest Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(23, "input", 42);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 43)(25, "button", 52);
    \u0275\u0275element(26, "i", 45);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "button", 46);
    \u0275\u0275listener("click", function ConsignmentsComponent_div_14_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275element(29, "i", 47);
    \u0275\u0275text(30, " Cancel ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("Edit Consignment #", ctx_r1.editingId, "");
    \u0275\u0275advance(4);
    \u0275\u0275property("formGroup", ctx_r1.editForm);
    \u0275\u0275advance(15);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.saving ? "Saving..." : "Save Changes", " ");
  }
}
function ConsignmentsComponent_div_15_option_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 60);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r6 = ctx.$implicit;
    \u0275\u0275property("value", s_r6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r6);
  }
}
function ConsignmentsComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 53)(1, "div", 28)(2, "div", 54);
    \u0275\u0275element(3, "i", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "h5", 31);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small", 5);
    \u0275\u0275text(8, "Update the consignment status");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 32)(10, "form", 33);
    \u0275\u0275listener("ngSubmit", function ConsignmentsComponent_div_15_Template_form_ngSubmit_10_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitStatus());
    });
    \u0275\u0275elementStart(11, "div", 34)(12, "div", 35)(13, "label", 36);
    \u0275\u0275text(14, "New Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "select", 56);
    \u0275\u0275template(16, ConsignmentsComponent_div_15_option_16_Template, 2, 2, "option", 57);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 43)(18, "button", 58);
    \u0275\u0275element(19, "i", 59);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 46);
    \u0275\u0275listener("click", function ConsignmentsComponent_div_15_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275element(22, "i", 47);
    \u0275\u0275text(23, " Cancel ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("Change Status \u2014 #", ctx_r1.editingId, "");
    \u0275\u0275advance(4);
    \u0275\u0275property("formGroup", ctx_r1.statusForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r1.statuses);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.saving ? "Updating..." : "Update Status", " ");
  }
}
function ConsignmentsComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 61)(1, "div", 28)(2, "div", 62);
    \u0275\u0275element(3, "i", 63);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "h5", 31);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small", 5);
    \u0275\u0275text(8, "Finalize and archive this consignment");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 32)(10, "form", 33);
    \u0275\u0275listener("ngSubmit", function ConsignmentsComponent_div_16_Template_form_ngSubmit_10_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitClose());
    });
    \u0275\u0275elementStart(11, "div", 34)(12, "div", 35)(13, "label", 36);
    \u0275\u0275text(14, "Final Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "select", 64)(16, "option", 65);
    \u0275\u0275text(17, "DELIVERED");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "option", 66);
    \u0275\u0275text(19, "SPOILED");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "option", 67);
    \u0275\u0275text(21, "CLOSED");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "div", 68)(23, "label", 36);
    \u0275\u0275text(24, "Notes");
    \u0275\u0275elementEnd();
    \u0275\u0275element(25, "input", 69);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 43)(27, "button", 70);
    \u0275\u0275element(28, "i", 71);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "button", 46);
    \u0275\u0275listener("click", function ConsignmentsComponent_div_16_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275element(31, "i", 47);
    \u0275\u0275text(32, " Cancel ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("Close Consignment #", ctx_r1.editingId, "");
    \u0275\u0275advance(4);
    \u0275\u0275property("formGroup", ctx_r1.closeForm);
    \u0275\u0275advance(17);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.saving ? "Closing..." : "Close Consignment", " ");
  }
}
function ConsignmentsComponent_div_17_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 79);
    \u0275\u0275element(1, "div", 80);
    \u0275\u0275elementStart(2, "div");
    \u0275\u0275text(3, "Loading consignments...");
    \u0275\u0275elementEnd()();
  }
}
function ConsignmentsComponent_div_17_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 81);
    \u0275\u0275element(1, "i", 82);
    \u0275\u0275elementStart(2, "h6", 83);
    \u0275\u0275text(3, "No consignments yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 84);
    \u0275\u0275text(5, "Click ");
    \u0275\u0275elementStart(6, "strong");
    \u0275\u0275text(7, "New Consignment");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, " above to get started");
    \u0275\u0275elementEnd()();
  }
}
function ConsignmentsComponent_div_17_div_11_tr_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 88)(2, "span", 91);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td")(5, "div", 92)(6, "span", 93);
    \u0275\u0275element(7, "i", 94);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 95);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "td")(11, "strong");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "small", 5);
    \u0275\u0275text(14, "kg");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td")(16, "small", 5);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td")(19, "span", 96);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "td")(22, "small", 5);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "td", 89)(26, "div", 97)(27, "button", 98);
    \u0275\u0275listener("click", function ConsignmentsComponent_div_17_div_11_tr_19_Template_button_click_27_listener() {
      const c_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openEdit(c_r9));
    });
    \u0275\u0275element(28, "i", 99);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "button", 100);
    \u0275\u0275listener("click", function ConsignmentsComponent_div_17_div_11_tr_19_Template_button_click_29_listener() {
      const c_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openStatus(c_r9));
    });
    \u0275\u0275element(30, "i", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "button", 101);
    \u0275\u0275listener("click", function ConsignmentsComponent_div_17_div_11_tr_19_Template_button_click_31_listener() {
      const c_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openClose(c_r9));
    });
    \u0275\u0275element(32, "i", 102);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const c_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("#", c_r9.consignmentId, "");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(c_r9.produceType);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r9.quantityKg);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(c_r9.harvestDate);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.statusBadge(c_r9.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", c_r9.status, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(24, 7, c_r9.createdAt, "short"));
  }
}
function ConsignmentsComponent_div_17_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 85)(1, "table", 86)(2, "thead", 87)(3, "tr")(4, "th", 88);
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Produce");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Qty (Kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Harvest Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Created");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 89);
    \u0275\u0275text(17, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "tbody");
    \u0275\u0275template(19, ConsignmentsComponent_div_17_div_11_tr_19_Template, 33, 10, "tr", 90);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(19);
    \u0275\u0275property("ngForOf", ctx_r1.consignments);
  }
}
function ConsignmentsComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 72)(1, "div", 73)(2, "div")(3, "h5", 31);
    \u0275\u0275element(4, "i", 74);
    \u0275\u0275text(5, "All Consignments ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "small", 5);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 75);
    \u0275\u0275template(9, ConsignmentsComponent_div_17_div_9_Template, 4, 0, "div", 76)(10, ConsignmentsComponent_div_17_div_10_Template, 9, 0, "div", 77)(11, ConsignmentsComponent_div_17_div_11_Template, 20, 1, "div", 78);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", ctx_r1.consignments.length, " total record(s)");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loading && ctx_r1.consignments.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loading && ctx_r1.consignments.length > 0);
  }
}
var ConsignmentsComponent = class _ConsignmentsComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.consignmentService = inject(ConsignmentService);
    this.farmerService = inject(FarmerService);
    this.statuses = CONSIGNMENT_STATUSES;
    this.consignments = [];
    this.farmer = null;
    this.loading = false;
    this.saving = false;
    this.error = "";
    this.success = "";
    this.noProfile = false;
    this.mode = "none";
    this.editingId = null;
    this.createForm = this.fb.group({
      produceType: ["", Validators.required],
      quantityKg: [0, [Validators.required, Validators.min(0.1)]],
      harvestDate: ["", Validators.required]
    });
    this.editForm = this.fb.group({
      produceType: ["", Validators.required],
      quantityKg: [0, [Validators.required, Validators.min(0.1)]],
      harvestDate: ["", Validators.required]
    });
    this.statusForm = this.fb.group({
      status: ["CREATED", Validators.required]
    });
    this.closeForm = this.fb.group({
      finalStatus: ["DELIVERED", Validators.required],
      notes: ["", Validators.required]
    });
  }
  ngOnInit() {
    this.loadFarmer();
  }
  loadFarmer() {
    this.farmerService.me().subscribe({
      next: (f) => {
        this.farmer = f;
        this.loadList();
      },
      error: (err) => {
        if (err?.status === 404) {
          this.noProfile = true;
        } else {
          this.error = err?.error?.message || "Failed to load farmer profile";
        }
      }
    });
  }
  loadList() {
    this.loading = true;
    this.consignmentService.list().subscribe({
      next: (list) => {
        this.consignments = this.farmer ? list.filter((c) => c.farmerId === this.farmer.farmerId) : list;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load consignments";
      }
    });
  }
  // --- Create
  openCreate() {
    this.mode = "create";
    this.editingId = null;
    this.error = "";
    this.success = "";
    this.createForm.reset({ produceType: "", quantityKg: 0, harvestDate: "" });
  }
  submitCreate() {
    if (!this.farmer)
      return;
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    const v = this.createForm.value;
    this.consignmentService.create({
      farmerId: this.farmer.farmerId,
      produceType: v.produceType,
      quantityKg: Number(v.quantityKg),
      harvestDate: v.harvestDate
    }).subscribe({
      next: () => {
        this.saving = false;
        this.mode = "none";
        this.success = "Consignment created";
        this.loadList();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Create failed";
      }
    });
  }
  // --- Edit
  openEdit(c) {
    this.mode = "edit";
    this.editingId = c.consignmentId;
    this.error = "";
    this.success = "";
    this.editForm.patchValue({
      produceType: c.produceType,
      quantityKg: c.quantityKg,
      harvestDate: c.harvestDate
    });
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
    this.consignmentService.update(this.editingId, {
      produceType: v.produceType,
      quantityKg: Number(v.quantityKg),
      harvestDate: v.harvestDate
    }).subscribe({
      next: () => {
        this.saving = false;
        this.mode = "none";
        this.success = "Consignment updated";
        this.loadList();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Update failed";
      }
    });
  }
  // --- Status change
  openStatus(c) {
    this.mode = "status";
    this.editingId = c.consignmentId;
    this.error = "";
    this.success = "";
    this.statusForm.patchValue({ status: c.status });
  }
  submitStatus() {
    if (this.editingId == null)
      return;
    this.saving = true;
    this.consignmentService.changeStatus(this.editingId, { status: this.statusForm.value.status }).subscribe({
      next: () => {
        this.saving = false;
        this.mode = "none";
        this.success = "Status updated";
        this.loadList();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Status update failed";
      }
    });
  }
  // --- Close
  openClose(c) {
    this.mode = "close";
    this.editingId = c.consignmentId;
    this.error = "";
    this.success = "";
    this.closeForm.reset({ finalStatus: "DELIVERED", notes: "" });
  }
  submitClose() {
    if (this.editingId == null)
      return;
    if (this.closeForm.invalid) {
      this.closeForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.consignmentService.close(this.editingId, {
      finalStatus: this.closeForm.value.finalStatus,
      notes: this.closeForm.value.notes
    }).subscribe({
      next: () => {
        this.saving = false;
        this.mode = "none";
        this.success = "Consignment closed";
        this.loadList();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Close failed";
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
    switch (s) {
      case "CREATED":
        return "bg-secondary";
      case "IN_TRANSIT":
        return "bg-info text-dark";
      case "AT_WAREHOUSE":
        return "bg-primary";
      case "INSPECTED":
        return "bg-warning text-dark";
      case "DELIVERED":
        return "bg-success";
      case "SPOILED":
        return "bg-danger";
      case "CLOSED":
        return "bg-dark";
      default:
        return "bg-secondary";
    }
  }
  static {
    this.\u0275fac = function ConsignmentsComponent_Factory(t) {
      return new (t || _ConsignmentsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ConsignmentsComponent, selectors: [["app-consignments"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 18, vars: 9, consts: [[1, "d-flex", "justify-content-between", "align-items-center", "flex-wrap", "gap-3", "mb-4"], [1, "d-flex", "align-items-center", "gap-3"], [1, "page-icon-box"], [1, "bi", "bi-box-seam-fill"], [1, "fw-bold", "text-success-dark", "mb-0"], [1, "text-muted"], ["class", "btn btn-success fw-semibold shadow-sm px-3", 3, "click", 4, "ngIf"], ["class", "alert alert-warning d-flex align-items-center gap-3 rounded-3 shadow-sm border-0 mb-4", 4, "ngIf"], ["class", "alert alert-danger d-flex align-items-center gap-2 rounded-3 border-0 shadow-sm", 4, "ngIf"], ["class", "alert alert-success d-flex align-items-center gap-2 rounded-3 border-0 shadow-sm", 4, "ngIf"], ["class", "card shadow-sm border-0 rounded-3 mb-4 form-card form-card-success", 4, "ngIf"], ["class", "card shadow-sm border-0 rounded-3 mb-4 form-card form-card-primary", 4, "ngIf"], ["class", "card shadow-sm border-0 rounded-3 mb-4 form-card form-card-warning", 4, "ngIf"], ["class", "card shadow-sm border-0 rounded-3 mb-4 form-card form-card-dark", 4, "ngIf"], ["class", "card shadow-sm border-0 rounded-3", 4, "ngIf"], [1, "btn", "btn-success", "fw-semibold", "shadow-sm", "px-3", 3, "click"], [1, "bi", "bi-plus-circle", "me-1"], [1, "alert", "alert-warning", "d-flex", "align-items-center", "gap-3", "rounded-3", "shadow-sm", "border-0", "mb-4"], [1, "bi", "bi-exclamation-triangle-fill", "fs-3", "text-warning"], [1, "flex-grow-1"], [1, "small", "text-muted"], ["routerLink", "/farmer/profile", 1, "btn", "btn-warning", "btn-sm", "fw-semibold"], [1, "bi", "bi-arrow-right", "ms-1"], [1, "alert", "alert-danger", "d-flex", "align-items-center", "gap-2", "rounded-3", "border-0", "shadow-sm"], [1, "bi", "bi-exclamation-circle-fill"], [1, "alert", "alert-success", "d-flex", "align-items-center", "gap-2", "rounded-3", "border-0", "shadow-sm"], [1, "bi", "bi-check-circle-fill"], [1, "card", "shadow-sm", "border-0", "rounded-3", "mb-4", "form-card", "form-card-success"], [1, "card-header", "bg-white", "border-bottom", "py-3", "d-flex", "align-items-center", "gap-2"], [1, "form-icon", "bg-success-soft", "text-success-dark"], [1, "bi", "bi-plus-circle-fill"], [1, "mb-0", "fw-bold", "text-success-dark"], [1, "card-body", "p-4"], [3, "ngSubmit", "formGroup"], [1, "row", "g-3"], [1, "col-md-4"], [1, "form-label", "fw-semibold", "small", "text-success-dark"], [1, "bi", "bi-basket-fill", "text-success", "me-1"], ["formControlName", "produceType", "placeholder", "e.g. Tomato", 1, "form-control", "form-control-modern"], [1, "bi", "bi-speedometer2", "text-success", "me-1"], ["type", "number", "formControlName", "quantityKg", "min", "0.1", "step", "0.1", 1, "form-control", "form-control-modern"], [1, "bi", "bi-calendar-event", "text-success", "me-1"], ["type", "date", "formControlName", "harvestDate", 1, "form-control", "form-control-modern"], [1, "mt-4", "d-flex", "gap-2"], [1, "btn", "btn-success", "fw-semibold", 3, "disabled"], [1, "bi", "bi-check2", "me-1"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], [1, "bi", "bi-x-lg", "me-1"], [1, "card", "shadow-sm", "border-0", "rounded-3", "mb-4", "form-card", "form-card-primary"], [1, "form-icon", "bg-primary-soft", "text-primary-dark"], [1, "bi", "bi-pencil-fill"], ["formControlName", "produceType", 1, "form-control", "form-control-modern"], [1, "btn", "btn-primary", "fw-semibold", 3, "disabled"], [1, "card", "shadow-sm", "border-0", "rounded-3", "mb-4", "form-card", "form-card-warning"], [1, "form-icon", "bg-warning-soft", "text-warning-dark"], [1, "bi", "bi-arrow-repeat"], ["formControlName", "status", 1, "form-select", "form-control-modern"], [3, "value", 4, "ngFor", "ngForOf"], [1, "btn", "btn-warning", "text-white", "fw-semibold", 3, "disabled"], [1, "bi", "bi-arrow-repeat", "me-1"], [3, "value"], [1, "card", "shadow-sm", "border-0", "rounded-3", "mb-4", "form-card", "form-card-dark"], [1, "form-icon", "bg-dark-soft", "text-dark"], [1, "bi", "bi-archive-fill"], ["formControlName", "finalStatus", 1, "form-select", "form-control-modern"], ["value", "DELIVERED"], ["value", "SPOILED"], ["value", "CLOSED"], [1, "col-md-8"], ["formControlName", "notes", "placeholder", "Add closing notes...", 1, "form-control", "form-control-modern"], [1, "btn", "btn-dark", "fw-semibold", 3, "disabled"], [1, "bi", "bi-archive", "me-1"], [1, "card", "shadow-sm", "border-0", "rounded-3"], [1, "card-header", "bg-white", "border-bottom", "py-3", "d-flex", "justify-content-between", "align-items-center", "flex-wrap", "gap-2"], [1, "bi", "bi-list-ul", "text-success", "me-2"], [1, "card-body", "p-0"], ["class", "text-center py-5 text-muted", 4, "ngIf"], ["class", "text-center py-5", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "text-center", "py-5", "text-muted"], ["role", "status", 1, "spinner-border", "text-success", "mb-2"], [1, "text-center", "py-5"], [1, "bi", "bi-inbox", "display-4", "text-success-light"], [1, "fw-bold", "text-success-dark", "mt-2", "mb-1"], [1, "text-muted", "small", "mb-3"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle", "mb-0"], [1, "table-light"], [1, "ps-4"], [1, "text-end", "pe-4"], [4, "ngFor", "ngForOf"], [1, "fw-semibold", "text-success"], [1, "d-flex", "align-items-center", "gap-2"], [1, "produce-icon"], [1, "bi", "bi-basket-fill"], [1, "fw-semibold"], [1, "badge", "rounded-pill", "status-pill", 3, "ngClass"], ["role", "group", 1, "btn-group", "btn-group-sm", "action-group"], ["title", "Edit", 1, "btn", "btn-outline-primary", "action-btn", 3, "click"], [1, "bi", "bi-pencil"], ["title", "Change Status", 1, "btn", "btn-outline-warning", "action-btn", 3, "click"], ["title", "Close", 1, "btn", "btn-outline-dark", "action-btn", 3, "click"], [1, "bi", "bi-archive"]], template: function ConsignmentsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
        \u0275\u0275element(3, "i", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div")(5, "h3", 4);
        \u0275\u0275text(6, "My Consignments");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "small", 5);
        \u0275\u0275text(8, "Manage your produce shipments end-to-end");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(9, ConsignmentsComponent_button_9_Template, 3, 0, "button", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275template(10, ConsignmentsComponent_div_10_Template, 10, 0, "div", 7)(11, ConsignmentsComponent_div_11_Template, 3, 1, "div", 8)(12, ConsignmentsComponent_div_12_Template, 3, 1, "div", 9)(13, ConsignmentsComponent_div_13_Template, 34, 3, "div", 10)(14, ConsignmentsComponent_div_14_Template, 31, 4, "div", 11)(15, ConsignmentsComponent_div_15_Template, 24, 5, "div", 12)(16, ConsignmentsComponent_div_16_Template, 33, 4, "div", 13)(17, ConsignmentsComponent_div_17_Template, 12, 4, "div", 14);
      }
      if (rf & 2) {
        \u0275\u0275advance(9);
        \u0275\u0275property("ngIf", ctx.farmer && ctx.mode === "none");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.noProfile);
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
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode === "close");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.noProfile);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DatePipe, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName, RouterLink], styles: ["\n\n.text-success-dark[_ngcontent-%COMP%] {\n  color: #1B4332;\n}\n.text-success-light[_ngcontent-%COMP%] {\n  color: #D8F3DC;\n}\n.text-primary-dark[_ngcontent-%COMP%] {\n  color: #155A8A;\n}\n.text-warning-dark[_ngcontent-%COMP%] {\n  color: #B88A45;\n}\n.page-icon-box[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  background:\n    linear-gradient(\n      135deg,\n      #2D6A4F,\n      #52B788);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 1.4rem;\n  box-shadow: 0 8px 20px rgba(45, 106, 79, 0.25);\n}\n.form-card[_ngcontent-%COMP%] {\n  border-top: 3px solid transparent;\n}\n.form-card-success[_ngcontent-%COMP%] {\n  border-top-color: #52B788;\n}\n.form-card-primary[_ngcontent-%COMP%] {\n  border-top-color: #1B7AAB;\n}\n.form-card-warning[_ngcontent-%COMP%] {\n  border-top-color: #E6A23C;\n}\n.form-card-dark[_ngcontent-%COMP%] {\n  border-top-color: #1B4332;\n}\n.form-icon[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1rem;\n  flex-shrink: 0;\n}\n.bg-success-soft[_ngcontent-%COMP%] {\n  background: #D8F3DC;\n}\n.bg-primary-soft[_ngcontent-%COMP%] {\n  background: #E3F2FD;\n}\n.bg-warning-soft[_ngcontent-%COMP%] {\n  background: #FDF6E3;\n}\n.bg-dark-soft[_ngcontent-%COMP%] {\n  background: #E9ECEF;\n}\n.form-control-modern[_ngcontent-%COMP%] {\n  border: 1.5px solid #E5E9E7;\n  border-radius: 8px;\n  padding: 0.55rem 0.85rem;\n  font-size: 0.92rem;\n  transition: all 0.2s ease;\n}\n.form-control-modern[_ngcontent-%COMP%]:focus {\n  border-color: #52B788;\n  box-shadow: 0 0 0 3px rgba(82, 183, 136, 0.15);\n}\n.btn-success[_ngcontent-%COMP%] {\n  background: #2D6A4F;\n  border-color: #2D6A4F;\n}\n.btn-success[_ngcontent-%COMP%]:hover {\n  background: #1B4332;\n  border-color: #1B4332;\n  transform: translateY(-1px);\n  box-shadow: 0 4px 10px rgba(45, 106, 79, 0.25);\n}\n.produce-icon[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  background: #D8F3DC;\n  color: #2D6A4F;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.9rem;\n}\n.status-pill[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 600;\n  padding: 0.4em 0.8em;\n  letter-spacing: 0.3px;\n}\n.status-pill.bg-success[_ngcontent-%COMP%], .status-pill.bg-primary[_ngcontent-%COMP%] {\n  background: #D8F3DC !important;\n  color: #2D6A4F !important;\n}\n.status-pill.bg-info[_ngcontent-%COMP%] {\n  background: #E3F2FD !important;\n  color: #1B7AAB !important;\n}\n.status-pill.bg-warning[_ngcontent-%COMP%] {\n  background: #FDF6E3 !important;\n  color: #B88A45 !important;\n}\n.status-pill.bg-danger[_ngcontent-%COMP%] {\n  background: #FDECEA !important;\n  color: #C0392B !important;\n}\n.status-pill.bg-secondary[_ngcontent-%COMP%] {\n  background: #ECEFF1 !important;\n  color: #546E7A !important;\n}\n.action-group[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%] {\n  border-radius: 6px !important;\n  margin: 0 2px;\n  transition: all 0.2s ease;\n}\n.action-btn[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n}\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background-color: rgba(82, 183, 136, 0.05);\n}\n.card.shadow-sm[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 6px 16px rgba(27, 67, 50, 0.08) !important;\n  transition: box-shadow 0.2s ease;\n}\n/*# sourceMappingURL=consignments.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ConsignmentsComponent, { className: "ConsignmentsComponent", filePath: "src\\app\\features\\farmer\\consignments\\consignments.component.ts", lineNumber: 21 });
})();
export {
  ConsignmentsComponent
};
//# sourceMappingURL=chunk-FGMMQUXN.js.map
