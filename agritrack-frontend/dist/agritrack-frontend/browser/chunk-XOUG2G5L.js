import {
  TransportService
} from "./chunk-WEOSATCZ.js";
import {
  DefaultValueAccessor,
  FormArrayName,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormGroupName,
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

// src/app/features/dispatcher/routes/routes.component.ts
function RoutesComponent_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function RoutesComponent_button_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openCreate());
    });
    \u0275\u0275element(1, "i", 12);
    \u0275\u0275text(2, " New Route ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.vehicles.length === 0);
  }
}
function RoutesComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275element(1, "i", 14);
    \u0275\u0275text(2, " No vehicles available. Please ask an administrator to add vehicles before creating routes.\n");
    \u0275\u0275elementEnd();
  }
}
function RoutesComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error);
  }
}
function RoutesComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.success);
  }
}
function RoutesComponent_div_7_option_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const v_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngValue", v_r4.vehicleId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.vehicleLabel(v_r4));
  }
}
function RoutesComponent_div_7_div_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 39)(1, "div", 22)(2, "label", 40);
    \u0275\u0275text(3, "Location");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "input", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 22)(6, "label", 40);
    \u0275\u0275text(7, "Arrive at (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "input", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 43)(10, "label", 40);
    \u0275\u0275text(11, "Notes");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "input", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 45)(14, "button", 46);
    \u0275\u0275listener("click", function RoutesComponent_div_7_div_31_Template_button_click_14_listener() {
      const i_r6 = \u0275\u0275restoreView(_r5).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.removeCreateStop(i_r6));
    });
    \u0275\u0275element(15, "i", 47);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const i_r6 = ctx.index;
    \u0275\u0275property("formGroupName", i_r6);
  }
}
function RoutesComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 8)(2, "h5", 18);
    \u0275\u0275element(3, "i", 19);
    \u0275\u0275text(4, " New Route Plan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 20);
    \u0275\u0275listener("ngSubmit", function RoutesComponent_div_7_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitCreate());
    });
    \u0275\u0275elementStart(6, "div", 21)(7, "div", 22)(8, "label", 23);
    \u0275\u0275text(9, "Vehicle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "select", 24)(11, "option", 25);
    \u0275\u0275text(12, "\u2014 pick a vehicle \u2014");
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, RoutesComponent_div_7_option_13_Template, 2, 2, "option", 26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 22)(15, "label", 23);
    \u0275\u0275text(16, "Start at");
    \u0275\u0275elementEnd();
    \u0275\u0275element(17, "input", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 22)(19, "label", 23);
    \u0275\u0275text(20, "End at");
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "input", 28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 29)(23, "div", 30)(24, "label", 31)(25, "strong");
    \u0275\u0275text(26, "Stops");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "button", 32);
    \u0275\u0275listener("click", function RoutesComponent_div_7_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addCreateStop());
    });
    \u0275\u0275element(28, "i", 33);
    \u0275\u0275text(29, " Add stop");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 34);
    \u0275\u0275template(31, RoutesComponent_div_7_div_31_Template, 16, 1, "div", 35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 29)(33, "button", 36);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "button", 37);
    \u0275\u0275listener("click", function RoutesComponent_div_7_Template_button_click_35_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275text(36, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r1.createForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngValue", 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.vehicles);
    \u0275\u0275advance(18);
    \u0275\u0275property("ngForOf", ctx_r1.createStops.controls);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.saving ? "Creating..." : "Create");
  }
}
function RoutesComponent_div_8_option_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const v_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngValue", v_r8.vehicleId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.vehicleLabel(v_r8));
  }
}
function RoutesComponent_div_8_div_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 39)(1, "div", 22);
    \u0275\u0275element(2, "input", 54);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 22);
    \u0275\u0275element(4, "input", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 43);
    \u0275\u0275element(6, "input", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 45)(8, "button", 56);
    \u0275\u0275listener("click", function RoutesComponent_div_8_div_41_Template_button_click_8_listener() {
      const i_r10 = \u0275\u0275restoreView(_r9).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.removeEditStop(i_r10));
    });
    \u0275\u0275element(9, "i", 47);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const i_r10 = ctx.index;
    \u0275\u0275property("formGroupName", i_r10);
  }
}
function RoutesComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 8)(2, "h5", 18);
    \u0275\u0275element(3, "i", 48);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 20);
    \u0275\u0275listener("ngSubmit", function RoutesComponent_div_8_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitEdit());
    });
    \u0275\u0275elementStart(6, "div", 21)(7, "div", 43)(8, "label", 23);
    \u0275\u0275text(9, "Vehicle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "select", 24);
    \u0275\u0275template(11, RoutesComponent_div_8_option_11_Template, 2, 2, "option", 26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 43)(13, "label", 23);
    \u0275\u0275text(14, "Start at");
    \u0275\u0275elementEnd();
    \u0275\u0275element(15, "input", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 43)(17, "label", 23);
    \u0275\u0275text(18, "End at");
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "input", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 43)(21, "label", 23);
    \u0275\u0275text(22, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "select", 49)(24, "option", 50);
    \u0275\u0275text(25, "PLANNED");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "option", 51);
    \u0275\u0275text(27, "IN_PROGRESS");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "option", 52);
    \u0275\u0275text(29, "COMPLETED");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "option", 53);
    \u0275\u0275text(31, "CANCELLED");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(32, "div", 29)(33, "div", 30)(34, "label", 31)(35, "strong");
    \u0275\u0275text(36, "Stops");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "button", 32);
    \u0275\u0275listener("click", function RoutesComponent_div_8_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addEditStop());
    });
    \u0275\u0275element(38, "i", 33);
    \u0275\u0275text(39, " Add stop");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "div", 34);
    \u0275\u0275template(41, RoutesComponent_div_8_div_41_Template, 10, 1, "div", 35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div", 29)(43, "button", 36);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "button", 37);
    \u0275\u0275listener("click", function RoutesComponent_div_8_Template_button_click_45_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275text(46, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Edit Route #", ctx_r1.editingId, "");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.editForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r1.vehicles);
    \u0275\u0275advance(30);
    \u0275\u0275property("ngForOf", ctx_r1.editStops.controls);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.saving ? "Saving..." : "Save");
  }
}
function RoutesComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57);
    \u0275\u0275element(1, "i", 58);
    \u0275\u0275text(2, " Loading routes...");
    \u0275\u0275elementEnd();
  }
}
function RoutesComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57);
    \u0275\u0275text(1, "No routes yet. Click ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3, "New Route");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " to schedule one.");
    \u0275\u0275elementEnd();
  }
}
function RoutesComponent_div_13_tr_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td")(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td")(7, "small");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td")(11, "small");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td")(15, "small");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "td")(18, "small");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "td")(21, "span", 63);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "td", 61)(24, "button", 64);
    \u0275\u0275listener("click", function RoutesComponent_div_13_tr_21_Template_button_click_24_listener() {
      const r_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openEdit(r_r12));
    });
    \u0275\u0275element(25, "i", 65);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const r_r12 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", r_r12.routeId, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r12.vehicleRegNumber);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(9, 8, r_r12.startAt, "short"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(13, 11, r_r12.endAt, "short"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.stopsPreview(r_r12.stopsJson));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r12.dispatcherName);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.statusBadge(r_r12.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r12.status);
  }
}
function RoutesComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59)(1, "table", 60)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Vehicle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Start");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "End");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Stops");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Dispatcher");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th", 61);
    \u0275\u0275text(19, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "tbody");
    \u0275\u0275template(21, RoutesComponent_div_13_tr_21_Template, 26, 14, "tr", 62);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(21);
    \u0275\u0275property("ngForOf", ctx_r1.routes);
  }
}
var RoutesComponent = class _RoutesComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.transport = inject(TransportService);
    this.auth = inject(AuthService);
    this.user = this.auth.currentUser();
    this.vehicles = [];
    this.routes = [];
    this.loading = false;
    this.saving = false;
    this.error = "";
    this.success = "";
    this.mode = "none";
    this.editingId = null;
    this.createForm = this.fb.group({
      vehicleId: [0, [Validators.required, Validators.min(1)]],
      startAt: ["", Validators.required],
      endAt: ["", Validators.required],
      stops: this.fb.array([])
    });
    this.editForm = this.fb.group({
      vehicleId: [0, [Validators.required, Validators.min(1)]],
      startAt: ["", Validators.required],
      endAt: ["", Validators.required],
      status: ["PLANNED"],
      stops: this.fb.array([])
    });
  }
  get createStops() {
    return this.createForm.get("stops");
  }
  get editStops() {
    return this.editForm.get("stops");
  }
  ngOnInit() {
    this.loading = true;
    this.transport.listVehicles().subscribe({
      next: (vs) => {
        this.vehicles = vs || [];
        this.loadRoutes();
      },
      error: () => this.loadRoutes()
    });
  }
  loadRoutes() {
    this.loading = true;
    this.transport.listRoutes().subscribe({
      next: (rs) => {
        this.routes = rs || [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load routes";
      }
    });
  }
  newStop(s) {
    return this.fb.group({
      location: [s?.location ?? "", Validators.required],
      arriveAt: [s?.arriveAt ?? ""],
      notes: [s?.notes ?? ""]
    });
  }
  addCreateStop() {
    this.createStops.push(this.newStop());
  }
  removeCreateStop(i) {
    this.createStops.removeAt(i);
  }
  addEditStop() {
    this.editStops.push(this.newStop());
  }
  removeEditStop(i) {
    this.editStops.removeAt(i);
  }
  // --- Create
  openCreate() {
    this.mode = "create";
    this.editingId = null;
    this.error = "";
    this.success = "";
    this.createForm.reset({ vehicleId: 0, startAt: "", endAt: "" });
    this.createStops.clear();
    this.addCreateStop();
  }
  submitCreate() {
    if (!this.user)
      return;
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    const v = this.createForm.value;
    const stops = (v.stops || []).filter((s) => s.location?.trim());
    this.transport.createRoute({
      vehicleId: Number(v.vehicleId),
      dispatcherId: this.user.userId,
      // Backend stores LocalDateTime (no timezone). Send raw datetime-local value to avoid UTC shift.
      startAt: this.toLocalDateTimeString(v.startAt),
      endAt: this.toLocalDateTimeString(v.endAt),
      stopsJson: JSON.stringify(stops)
    }).subscribe({
      next: () => {
        this.saving = false;
        this.mode = "none";
        this.success = "Route created";
        this.loadRoutes();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Create failed";
      }
    });
  }
  // --- Edit
  openEdit(r) {
    this.mode = "edit";
    this.editingId = r.routeId;
    this.error = "";
    this.success = "";
    this.editStops.clear();
    let parsed = [];
    try {
      parsed = JSON.parse(r.stopsJson || "[]");
    } catch {
      parsed = [];
    }
    if (parsed.length === 0)
      parsed = [{ location: "", arriveAt: "", notes: "" }];
    parsed.forEach((s) => this.editStops.push(this.newStop(s)));
    this.editForm.patchValue({
      vehicleId: r.vehicleId,
      startAt: this.toDateTimeLocal(r.startAt),
      endAt: this.toDateTimeLocal(r.endAt),
      status: r.status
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
    const stops = (v.stops || []).filter((s) => s.location?.trim());
    this.transport.updateRoute(this.editingId, {
      vehicleId: Number(v.vehicleId),
      startAt: this.toLocalDateTimeString(v.startAt),
      endAt: this.toLocalDateTimeString(v.endAt),
      stopsJson: JSON.stringify(stops),
      status: v.status
    }).subscribe({
      next: () => {
        this.saving = false;
        this.mode = "none";
        this.success = "Route updated";
        this.loadRoutes();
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
  // helpers
  toDateTimeLocal(iso) {
    if (!iso)
      return "";
    return iso.length >= 16 ? iso.slice(0, 16) : iso;
  }
  // Ensure datetime-local strings have seconds — Spring's LocalDateTime parser likes "yyyy-MM-ddTHH:mm:ss".
  toLocalDateTimeString(s) {
    if (!s)
      return "";
    return s.length === 16 ? `${s}:00` : s;
  }
  stopsPreview(json) {
    try {
      const arr = JSON.parse(json || "[]");
      if (!Array.isArray(arr) || arr.length === 0)
        return "\u2014";
      return arr.map((s) => s.location).filter(Boolean).join(" \u2192 ");
    } catch {
      return json || "\u2014";
    }
  }
  vehicleLabel(v) {
    return `${v.regNumber} (${v.type}, ${v.capacityKg} Kg)`;
  }
  statusBadge(s) {
    switch ((s || "").toUpperCase()) {
      case "PLANNED":
        return "bg-secondary";
      case "IN_PROGRESS":
        return "bg-primary";
      case "COMPLETED":
        return "bg-success";
      case "CANCELLED":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  }
  static {
    this.\u0275fac = function RoutesComponent_Factory(t) {
      return new (t || _RoutesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RoutesComponent, selectors: [["app-routes"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 14, vars: 9, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], ["class", "btn btn-success", 3, "disabled", "click", 4, "ngIf"], ["class", "alert alert-warning", 4, "ngIf"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "alert alert-success py-2 small", 4, "ngIf"], ["class", "card shadow-sm mb-3", 4, "ngIf"], [1, "card", "shadow-sm"], [1, "card-body"], ["class", "text-muted", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "btn", "btn-success", 3, "click", "disabled"], [1, "bi", "bi-plus-circle"], [1, "alert", "alert-warning"], [1, "bi", "bi-exclamation-circle"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-success", "py-2", "small"], [1, "card", "shadow-sm", "mb-3"], [1, "card-title"], [1, "bi", "bi-plus-circle", "text-success"], [3, "ngSubmit", "formGroup"], [1, "row", "g-2"], [1, "col-md-4"], [1, "form-label"], ["formControlName", "vehicleId", 1, "form-select"], ["disabled", "", 3, "ngValue"], [3, "ngValue", 4, "ngFor", "ngForOf"], ["type", "datetime-local", "formControlName", "startAt", 1, "form-control"], ["type", "datetime-local", "formControlName", "endAt", 1, "form-control"], [1, "mt-3"], [1, "d-flex", "justify-content-between", "align-items-center"], [1, "form-label", "mb-0"], ["type", "button", 1, "btn", "btn-sm", "btn-outline-success", 3, "click"], [1, "bi", "bi-plus"], ["formArrayName", "stops"], ["class", "row g-2 mt-2 align-items-end", 3, "formGroupName", 4, "ngFor", "ngForOf"], [1, "btn", "btn-primary", "me-2", 3, "disabled"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], [3, "ngValue"], [1, "row", "g-2", "mt-2", "align-items-end", 3, "formGroupName"], [1, "form-label", "small", "text-muted"], ["formControlName", "location", "placeholder", "e.g. Warehouse A", 1, "form-control", "form-control-sm"], ["type", "datetime-local", "formControlName", "arriveAt", 1, "form-control", "form-control-sm"], [1, "col-md-3"], ["formControlName", "notes", "placeholder", "e.g. pickup #12", 1, "form-control", "form-control-sm"], [1, "col-md-1", "text-end"], ["type", "button", "title", "Remove", 1, "btn", "btn-sm", "btn-outline-danger", 3, "click"], [1, "bi", "bi-x"], [1, "bi", "bi-pencil", "text-primary"], ["formControlName", "status", 1, "form-select"], ["value", "PLANNED"], ["value", "IN_PROGRESS"], ["value", "COMPLETED"], ["value", "CANCELLED"], ["formControlName", "location", "placeholder", "Location", 1, "form-control", "form-control-sm"], ["formControlName", "notes", "placeholder", "Notes", 1, "form-control", "form-control-sm"], ["type", "button", 1, "btn", "btn-sm", "btn-outline-danger", 3, "click"], [1, "text-muted"], [1, "bi", "bi-arrow-clockwise"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle"], [1, "text-end"], [4, "ngFor", "ngForOf"], [1, "badge", 3, "ngClass"], ["title", "Edit", 1, "btn", "btn-sm", "btn-outline-primary", 3, "click"], [1, "bi", "bi-pencil"]], template: function RoutesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "Route Plans");
        \u0275\u0275elementEnd();
        \u0275\u0275template(3, RoutesComponent_button_3_Template, 3, 1, "button", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, RoutesComponent_div_4_Template, 3, 0, "div", 3)(5, RoutesComponent_div_5_Template, 2, 1, "div", 4)(6, RoutesComponent_div_6_Template, 2, 1, "div", 5)(7, RoutesComponent_div_7_Template, 37, 6, "div", 6)(8, RoutesComponent_div_8_Template, 47, 6, "div", 6);
        \u0275\u0275elementStart(9, "div", 7)(10, "div", 8);
        \u0275\u0275template(11, RoutesComponent_div_11_Template, 3, 0, "div", 9)(12, RoutesComponent_div_12_Template, 5, 0, "div", 9)(13, RoutesComponent_div_13_Template, 22, 1, "div", 10);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.mode === "none");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.vehicles.length === 0 && !ctx.loading);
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
        \u0275\u0275property("ngIf", !ctx.loading && ctx.routes.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.routes.length > 0);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DatePipe, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, FormGroupName, FormArrayName], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RoutesComponent, { className: "RoutesComponent", filePath: "src\\app\\features\\dispatcher\\routes\\routes.component.ts", lineNumber: 18 });
})();
export {
  RoutesComponent
};
//# sourceMappingURL=chunk-XOUG2G5L.js.map
