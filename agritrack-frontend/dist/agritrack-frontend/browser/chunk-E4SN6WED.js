import {
  DeliveryService
} from "./chunk-DX3BKLT6.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NumberValueAccessor,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-27HURNB2.js";
import {
  AuthService
} from "./chunk-VM3XSDZY.js";
import "./chunk-UNDL5YA3.js";
import "./chunk-DZZWG5BW.js";
import {
  CommonModule,
  DatePipe,
  DecimalPipe,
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

// src/app/features/driver/trips/trips.component.ts
function TripsComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "small", 13);
    \u0275\u0275text(2, "Total distance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "strong", 14);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(5, 1, ctx_r0.totalDistance, "1.0-1"), " km");
  }
}
function TripsComponent_button_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 15);
    \u0275\u0275listener("click", function TripsComponent_button_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openCreate());
    });
    \u0275\u0275element(1, "i", 16);
    \u0275\u0275text(2, " Log Trip ");
    \u0275\u0275elementEnd();
  }
}
function TripsComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function TripsComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.success);
  }
}
function TripsComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 9)(2, "h5", 20);
    \u0275\u0275element(3, "i", 21);
    \u0275\u0275text(4, " Log New Trip");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 22);
    \u0275\u0275listener("ngSubmit", function TripsComponent_div_8_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.submitCreate());
    });
    \u0275\u0275elementStart(6, "div", 23)(7, "div", 24)(8, "label", 25);
    \u0275\u0275text(9, "Route ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 24)(12, "label", 25);
    \u0275\u0275text(13, "Departed at");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 24)(16, "label", 25);
    \u0275\u0275text(17, "Arrived at");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "input", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 24)(20, "label", 25);
    \u0275\u0275text(21, "Distance (km)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(22, "input", 29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 30)(24, "div", 31)(25, "label", 25);
    \u0275\u0275text(26, "Notes (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(27, "input", 32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 33)(29, "button", 34);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "button", 35);
    \u0275\u0275listener("click", function TripsComponent_div_8_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancel());
    });
    \u0275\u0275text(32, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r0.createForm);
    \u0275\u0275advance(24);
    \u0275\u0275property("disabled", ctx_r0.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.saving ? "Saving..." : "Log Trip");
  }
}
function TripsComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275element(1, "i", 37);
    \u0275\u0275text(2, " Loading trips...");
    \u0275\u0275elementEnd();
  }
}
function TripsComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275text(1, "No trips logged yet. Click ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3, "Log Trip");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " after completing a delivery.");
    \u0275\u0275elementEnd();
  }
}
function TripsComponent_div_13_tr_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td")(6, "small");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "td")(10, "small");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td")(17, "small", 36);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", t_r4.tripId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Route #", t_r4.routeId, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(8, 6, t_r4.departedAt, "short"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(12, 9, t_r4.arrivedAt, "short"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(15, 12, t_r4.distanceKm, "1.0-1"), " km");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4.notes || "\u2014");
  }
}
function TripsComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "table", 39)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Trip ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Route");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Departed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Arrived");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Distance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Notes");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275template(17, TripsComponent_div_13_tr_17_Template, 19, 15, "tr", 40);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(17);
    \u0275\u0275property("ngForOf", ctx_r0.trips);
  }
}
var TripsComponent = class _TripsComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.delivery = inject(DeliveryService);
    this.auth = inject(AuthService);
    this.user = this.auth.currentUser();
    this.trips = [];
    this.loading = false;
    this.saving = false;
    this.error = "";
    this.success = "";
    this.showCreate = false;
    this.createForm = this.fb.group({
      routeId: [0, [Validators.required, Validators.min(1)]],
      departedAt: ["", Validators.required],
      arrivedAt: ["", Validators.required],
      distanceKm: [0, [Validators.required, Validators.min(0)]],
      notes: [""]
    });
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    this.delivery.listTrips().subscribe({
      next: (list) => {
        const all = list || [];
        this.trips = this.user ? all.filter((t) => t.driverId === this.user.userId) : all;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load trips";
      }
    });
  }
  openCreate() {
    this.showCreate = true;
    this.error = "";
    this.success = "";
    const now = /* @__PURE__ */ new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const nowLocal = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
    this.createForm.reset({ routeId: 0, departedAt: nowLocal, arrivedAt: nowLocal, distanceKm: 0, notes: "" });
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
    this.delivery.logTrip({
      routeId: Number(v.routeId),
      driverId: this.user.userId,
      // Backend stores LocalDateTime (no TZ). Send raw datetime-local string to avoid UTC shift.
      departedAt: this.toLdt(v.departedAt),
      arrivedAt: this.toLdt(v.arrivedAt),
      distanceKm: Number(v.distanceKm),
      notes: v.notes || ""
    }).subscribe({
      next: () => {
        this.saving = false;
        this.showCreate = false;
        this.success = "Trip logged";
        this.load();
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
  // Append ":00" to a "yyyy-MM-ddTHH:mm" string from datetime-local so Spring's LocalDateTime parser is happy.
  toLdt(s) {
    return s && s.length === 16 ? `${s}:00` : s || "";
  }
  get totalDistance() {
    return this.trips.reduce((s, t) => s + (Number(t.distanceKm) || 0), 0);
  }
  static {
    this.\u0275fac = function TripsComponent_Factory(t) {
      return new (t || _TripsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TripsComponent, selectors: [["app-trips"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 14, vars: 8, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], [1, "d-flex", "gap-2", "align-items-center"], ["class", "text-end", 4, "ngIf"], ["class", "btn btn-success btn-sm", 3, "click", 4, "ngIf"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "alert alert-success py-2 small", 4, "ngIf"], ["class", "card shadow-sm mb-3", 4, "ngIf"], [1, "card", "shadow-sm"], [1, "card-body"], ["class", "text-muted", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "text-end"], [1, "text-muted", "d-block"], [1, "text-success"], [1, "btn", "btn-success", "btn-sm", 3, "click"], [1, "bi", "bi-plus-circle"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-success", "py-2", "small"], [1, "card", "shadow-sm", "mb-3"], [1, "card-title"], [1, "bi", "bi-geo-alt", "text-success"], [3, "ngSubmit", "formGroup"], [1, "row", "g-2"], [1, "col-md-3"], [1, "form-label"], ["type", "number", "formControlName", "routeId", "min", "1", 1, "form-control"], ["type", "datetime-local", "formControlName", "departedAt", 1, "form-control"], ["type", "datetime-local", "formControlName", "arrivedAt", 1, "form-control"], ["type", "number", "formControlName", "distanceKm", "min", "0", "step", "0.1", 1, "form-control"], [1, "row", "g-2", "mt-1"], [1, "col-12"], ["formControlName", "notes", "placeholder", "e.g. detour due to rain", 1, "form-control"], [1, "mt-3"], [1, "btn", "btn-primary", "me-2", 3, "disabled"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], [1, "text-muted"], [1, "bi", "bi-arrow-clockwise"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle"], [4, "ngFor", "ngForOf"]], template: function TripsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "Trip Log");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 2);
        \u0275\u0275template(4, TripsComponent_div_4_Template, 6, 4, "div", 3)(5, TripsComponent_button_5_Template, 3, 0, "button", 4);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(6, TripsComponent_div_6_Template, 2, 1, "div", 5)(7, TripsComponent_div_7_Template, 2, 1, "div", 6)(8, TripsComponent_div_8_Template, 33, 3, "div", 7);
        \u0275\u0275elementStart(9, "div", 8)(10, "div", 9);
        \u0275\u0275template(11, TripsComponent_div_11_Template, 3, 0, "div", 10)(12, TripsComponent_div_12_Template, 5, 0, "div", 10)(13, TripsComponent_div_13_Template, 18, 1, "div", 11);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275property("ngIf", ctx.trips.length > 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.showCreate);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.success);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.showCreate);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.trips.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.trips.length > 0);
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, DecimalPipe, DatePipe, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TripsComponent, { className: "TripsComponent", filePath: "src\\app\\features\\driver\\trips\\trips.component.ts", lineNumber: 14 });
})();
export {
  TripsComponent
};
//# sourceMappingURL=chunk-E4SN6WED.js.map
