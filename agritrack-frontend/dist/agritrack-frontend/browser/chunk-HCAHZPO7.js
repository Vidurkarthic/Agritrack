import {
  TransportService
} from "./chunk-WEOSATCZ.js";
import {
  DeliveryService
} from "./chunk-DX3BKLT6.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-27HURNB2.js";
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
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QYBCP5YR.js";

// src/app/features/dispatcher/manifests/manifests.component.ts
var _c0 = () => [];
function DispatcherManifestsComponent_button_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275listener("click", function DispatcherManifestsComponent_button_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openCreate());
    });
    \u0275\u0275element(1, "i", 17);
    \u0275\u0275text(2, " New Manifest ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.routes.length === 0);
  }
}
function DispatcherManifestsComponent_div_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "i", 19);
    \u0275\u0275text(2, " No routes yet. Create a route on the ");
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4, "Routes");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " page first.\n");
    \u0275\u0275elementEnd();
  }
}
function DispatcherManifestsComponent_div_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error);
  }
}
function DispatcherManifestsComponent_div_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.success);
  }
}
function DispatcherManifestsComponent_div_26_option_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngValue", r_r4.routeId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.routeLabel(r_r4));
  }
}
function DispatcherManifestsComponent_div_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 13)(2, "h5", 23);
    \u0275\u0275element(3, "i", 24);
    \u0275\u0275text(4, " New Delivery Manifest");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 25);
    \u0275\u0275listener("ngSubmit", function DispatcherManifestsComponent_div_26_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitCreate());
    });
    \u0275\u0275elementStart(6, "div", 26)(7, "div", 27)(8, "label", 28);
    \u0275\u0275text(9, "Route");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "select", 29)(11, "option", 30);
    \u0275\u0275text(12, "\u2014 pick a route \u2014");
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, DispatcherManifestsComponent_div_26_option_13_Template, 2, 2, "option", 31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 27)(15, "label", 28);
    \u0275\u0275text(16, "Consignment IDs (comma-separated)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(17, "input", 32);
    \u0275\u0275elementStart(18, "small", 33);
    \u0275\u0275text(19, "Which consignments are part of this manifest.");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 34)(21, "button", 35);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 36);
    \u0275\u0275listener("click", function DispatcherManifestsComponent_div_26_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275text(24, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r1.createForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngValue", 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.routes);
    \u0275\u0275advance(8);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.saving ? "Creating..." : "Create Manifest");
  }
}
function DispatcherManifestsComponent_div_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275element(1, "i", 4);
    \u0275\u0275text(2, " Loading manifests...");
    \u0275\u0275elementEnd();
  }
}
function DispatcherManifestsComponent_div_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275text(1, "No manifests yet. Click ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3, "New Manifest");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " to create the first one.");
    \u0275\u0275elementEnd();
  }
}
function DispatcherManifestsComponent_div_31_tr_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td")(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td")(9, "small");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "td")(12, "small");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td")(15, "small", 33);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td")(19, "span", 41);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const m_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", m_r5.manifestId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Route #", m_r5.routeId, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(m_r5.vehicleRegNumber);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((m_r5.consignmentIds || \u0275\u0275pureFunction0(11, _c0)).join(", ") || "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(m_r5.createdBy);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(17, 8, m_r5.createdAt, "short"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.manifestBadge(m_r5.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r5.status);
  }
}
function DispatcherManifestsComponent_div_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "table", 39)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Route");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Vehicle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Consignments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Created By");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Created At");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Status");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "tbody");
    \u0275\u0275template(19, DispatcherManifestsComponent_div_31_tr_19_Template, 21, 12, "tr", 40);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(19);
    \u0275\u0275property("ngForOf", ctx_r1.manifests);
  }
}
var DispatcherManifestsComponent = class _DispatcherManifestsComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.transport = inject(TransportService);
    this.delivery = inject(DeliveryService);
    this.routes = [];
    this.manifests = [];
    this.loading = false;
    this.loadingRoutes = false;
    this.saving = false;
    this.error = "";
    this.success = "";
    this.showCreate = false;
    this.createForm = this.fb.group({
      routeId: [0, [Validators.required, Validators.min(1)]],
      consignmentIdsCsv: ["", Validators.required]
    });
  }
  ngOnInit() {
    this.loadRoutes();
    this.loadManifests();
  }
  loadRoutes() {
    this.loadingRoutes = true;
    this.transport.listRoutes().subscribe({
      next: (list) => {
        this.routes = list || [];
        this.loadingRoutes = false;
      },
      error: () => {
        this.loadingRoutes = false;
      }
    });
  }
  loadManifests() {
    this.loading = true;
    this.delivery.listManifests().subscribe({
      next: (list) => {
        this.manifests = list || [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load manifests";
      }
    });
  }
  openCreate() {
    this.showCreate = true;
    this.error = "";
    this.success = "";
    this.createForm.reset({ routeId: 0, consignmentIdsCsv: "" });
  }
  submitCreate() {
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }
    const ids = this.parseIds(this.createForm.value.consignmentIdsCsv || "");
    if (ids.length === 0) {
      this.error = "Provide at least one consignment ID";
      return;
    }
    this.saving = true;
    this.delivery.createManifest({
      routeId: Number(this.createForm.value.routeId),
      consignmentIds: ids
    }).subscribe({
      next: (m) => {
        this.saving = false;
        this.showCreate = false;
        this.success = `Manifest #${m.manifestId} created. The driver can now see it under My Manifests.`;
        this.loadManifests();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Create failed";
      }
    });
  }
  cancel() {
    this.showCreate = false;
    this.error = "";
    this.success = "";
  }
  parseIds(csv) {
    return csv.split(",").map((x) => Number(x.trim())).filter((n) => Number.isFinite(n) && n > 0);
  }
  routeLabel(r) {
    return `Route #${r.routeId} \u2014 ${r.vehicleRegNumber} (${new Date(r.startAt).toLocaleDateString()})`;
  }
  manifestBadge(s) {
    switch ((s || "").toUpperCase()) {
      case "DRAFT":
        return "bg-secondary";
      case "ISSUED":
        return "bg-info text-dark";
      case "IN_TRANSIT":
        return "bg-primary";
      case "DELIVERED":
        return "bg-success";
      case "CLOSED":
        return "bg-dark";
      default:
        return "bg-secondary";
    }
  }
  static {
    this.\u0275fac = function DispatcherManifestsComponent_Factory(t) {
      return new (t || _DispatcherManifestsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DispatcherManifestsComponent, selectors: [["app-dispatcher-manifests"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 32, vars: 9, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], [1, "d-flex", "gap-2"], [1, "btn", "btn-outline-primary", "btn-sm", 3, "click", "disabled"], [1, "bi", "bi-arrow-clockwise"], ["class", "btn btn-success", 3, "disabled", "click", 4, "ngIf"], [1, "alert", "alert-info", "py-2", "small"], [1, "bi", "bi-info-circle"], ["class", "alert alert-warning", 4, "ngIf"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "alert alert-success py-2 small", 4, "ngIf"], ["class", "card shadow-sm mb-3", 4, "ngIf"], [1, "card", "shadow-sm"], [1, "card-body"], ["class", "text-muted", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "btn", "btn-success", 3, "click", "disabled"], [1, "bi", "bi-plus-circle"], [1, "alert", "alert-warning"], [1, "bi", "bi-exclamation-circle"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-success", "py-2", "small"], [1, "card", "shadow-sm", "mb-3"], [1, "card-title"], [1, "bi", "bi-clipboard-data", "text-success"], [3, "ngSubmit", "formGroup"], [1, "row", "g-2"], [1, "col-md-6"], [1, "form-label"], ["formControlName", "routeId", 1, "form-select"], ["disabled", "", 3, "ngValue"], [3, "ngValue", 4, "ngFor", "ngForOf"], ["formControlName", "consignmentIdsCsv", "placeholder", "e.g. 1, 3, 7", 1, "form-control"], [1, "text-muted"], [1, "mt-3"], [1, "btn", "btn-primary", "me-2", 3, "disabled"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], [3, "ngValue"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle"], [4, "ngFor", "ngForOf"], [1, "badge", 3, "ngClass"]], template: function DispatcherManifestsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "Delivery Manifests");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 2)(4, "button", 3);
        \u0275\u0275listener("click", function DispatcherManifestsComponent_Template_button_click_4_listener() {
          return ctx.loadManifests();
        });
        \u0275\u0275element(5, "i", 4);
        \u0275\u0275text(6, " Refresh ");
        \u0275\u0275elementEnd();
        \u0275\u0275template(7, DispatcherManifestsComponent_button_7_Template, 3, 1, "button", 5);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "div", 6);
        \u0275\u0275element(9, "i", 7);
        \u0275\u0275text(10, " As Dispatcher, you create a manifest after a route is finalised. Once created, the assigned ");
        \u0275\u0275elementStart(11, "strong");
        \u0275\u0275text(12, "Driver");
        \u0275\u0275elementEnd();
        \u0275\u0275text(13, " sees it under ");
        \u0275\u0275elementStart(14, "em");
        \u0275\u0275text(15, "My Manifests");
        \u0275\u0275elementEnd();
        \u0275\u0275text(16, ", transports the load, and captures the ");
        \u0275\u0275elementStart(17, "strong");
        \u0275\u0275text(18, "Proof of Receipt");
        \u0275\u0275elementEnd();
        \u0275\u0275text(19, " at the buyer's location. The ");
        \u0275\u0275elementStart(20, "strong");
        \u0275\u0275text(21, "Buyer");
        \u0275\u0275elementEnd();
        \u0275\u0275text(22, " then confirms the delivery.\n");
        \u0275\u0275elementEnd();
        \u0275\u0275template(23, DispatcherManifestsComponent_div_23_Template, 6, 0, "div", 8)(24, DispatcherManifestsComponent_div_24_Template, 2, 1, "div", 9)(25, DispatcherManifestsComponent_div_25_Template, 2, 1, "div", 10)(26, DispatcherManifestsComponent_div_26_Template, 25, 5, "div", 11);
        \u0275\u0275elementStart(27, "div", 12)(28, "div", 13);
        \u0275\u0275template(29, DispatcherManifestsComponent_div_29_Template, 3, 0, "div", 14)(30, DispatcherManifestsComponent_div_30_Template, 5, 0, "div", 14)(31, DispatcherManifestsComponent_div_31_Template, 20, 1, "div", 15);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275property("disabled", ctx.loading);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", !ctx.showCreate);
        \u0275\u0275advance(16);
        \u0275\u0275property("ngIf", ctx.routes.length === 0 && !ctx.loadingRoutes);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.success);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.showCreate);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.manifests.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.manifests.length > 0);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DatePipe, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, FormsModule], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DispatcherManifestsComponent, { className: "DispatcherManifestsComponent", filePath: "src\\app\\features\\dispatcher\\manifests\\manifests.component.ts", lineNumber: 15 });
})();
export {
  DispatcherManifestsComponent
};
//# sourceMappingURL=chunk-HCAHZPO7.js.map
