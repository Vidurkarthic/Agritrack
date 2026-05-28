import {
  ConsignmentService
} from "./chunk-4SCQPHS4.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-27HURNB2.js";
import {
  RouterLink
} from "./chunk-EZ2KDHHB.js";
import "./chunk-UNDL5YA3.js";
import {
  CommonModule,
  DatePipe,
  DecimalPipe,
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
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-QYBCP5YR.js";

// src/app/features/dispatcher/consignments/consignments.component.ts
function DispatcherConsignmentsComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function DispatcherConsignmentsComponent_option_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r2 = ctx.$implicit;
    \u0275\u0275property("value", s_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r2 === "ALL" ? "All statuses" : s_r2);
  }
}
function DispatcherConsignmentsComponent_div_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "i", 25);
    \u0275\u0275text(2, " Loading consignments... ");
    \u0275\u0275elementEnd();
  }
}
function DispatcherConsignmentsComponent_div_55_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 37);
    \u0275\u0275listener("click", function DispatcherConsignmentsComponent_div_55_button_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.clearFilters());
    });
    \u0275\u0275text(1, " Clear filters ");
    \u0275\u0275elementEnd();
  }
}
function DispatcherConsignmentsComponent_div_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275element(1, "i", 34);
    \u0275\u0275elementStart(2, "p", 35);
    \u0275\u0275text(3, "No consignments match your filters.");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, DispatcherConsignmentsComponent_div_55_button_4_Template, 2, 0, "button", 36);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r0.statusFilter !== "ALL" || ctx_r0.searchTerm);
  }
}
function DispatcherConsignmentsComponent_div_56_tr_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 43);
    \u0275\u0275listener("click", function DispatcherConsignmentsComponent_div_56_tr_20_Template_tr_click_0_listener() {
      const c_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openDetail(c_r5));
    });
    \u0275\u0275elementStart(1, "td")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275text(5);
    \u0275\u0275elementStart(6, "small", 44);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 40);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td")(14, "small");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "td")(18, "span", 45);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "td")(21, "small");
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "td", 40)(25, "button", 46);
    \u0275\u0275listener("click", function DispatcherConsignmentsComponent_div_56_tr_20_Template_button_click_25_listener($event) {
      const c_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r0.openDetail(c_r5));
    });
    \u0275\u0275element(26, "i", 47);
    \u0275\u0275text(27, " View ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const c_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("#", c_r5.consignmentId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", c_r5.farmerName, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Farmer #", c_r5.farmerId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r5.produceType);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(12, 9, c_r5.quantityKg, "1.0-2"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 12, c_r5.harvestDate, "mediumDate"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r0.badge(c_r5.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r5.status);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(23, 15, c_r5.createdAt, "short"));
  }
}
function DispatcherConsignmentsComponent_div_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "table", 39)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Farmer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Produce");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 40);
    \u0275\u0275text(11, "Quantity (kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Harvest date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Created");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "th", 40);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "tbody");
    \u0275\u0275template(20, DispatcherConsignmentsComponent_div_56_tr_20_Template, 28, 18, "tr", 41);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 42);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(20);
    \u0275\u0275property("ngForOf", ctx_r0.filtered);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" Showing ", ctx_r0.filtered.length, " of ", ctx_r0.consignments.length, " consignment(s). ");
  }
}
function DispatcherConsignmentsComponent_div_57_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 65);
    \u0275\u0275element(1, "i", 25);
    \u0275\u0275text(2, " Refreshing latest details... ");
    \u0275\u0275elementEnd();
  }
}
function DispatcherConsignmentsComponent_div_57_div_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 66);
    \u0275\u0275element(1, "i", 67);
    \u0275\u0275text(2, " This consignment is in storage and ready to be loaded into a route. ");
    \u0275\u0275elementStart(3, "a", 68);
    \u0275\u0275text(4, "Create a load assignment");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, ". ");
    \u0275\u0275elementEnd();
  }
}
function DispatcherConsignmentsComponent_div_57_div_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 69);
    \u0275\u0275element(1, "i", 70);
    \u0275\u0275text(2, " Currently in transit. Track delivery on the manifest screen. ");
    \u0275\u0275elementEnd();
  }
}
function DispatcherConsignmentsComponent_div_57_div_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 71);
    \u0275\u0275element(1, "i", 72);
    \u0275\u0275text(2, " Not yet received by a warehouse \u2014 cannot be dispatched. ");
    \u0275\u0275elementEnd();
  }
}
function DispatcherConsignmentsComponent_div_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 48)(1, "div", 49)(2, "div", 50)(3, "div", 51)(4, "h5", 52);
    \u0275\u0275element(5, "i", 53);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 54);
    \u0275\u0275listener("click", function DispatcherConsignmentsComponent_div_57_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeDetail());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 55);
    \u0275\u0275template(9, DispatcherConsignmentsComponent_div_57_div_9_Template, 3, 0, "div", 56);
    \u0275\u0275elementStart(10, "div", 57)(11, "div", 58);
    \u0275\u0275text(12, "Current status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 59)(14, "span", 45);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 57)(17, "div", 58);
    \u0275\u0275text(18, "Farmer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 59);
    \u0275\u0275text(20);
    \u0275\u0275elementStart(21, "small", 2);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 57)(24, "div", 58);
    \u0275\u0275text(25, "Produce type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 59);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 57)(29, "div", 58);
    \u0275\u0275text(30, "Quantity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 59);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 57)(35, "div", 58);
    \u0275\u0275text(36, "Harvest date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 59);
    \u0275\u0275text(38);
    \u0275\u0275pipe(39, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "div", 57)(41, "div", 58);
    \u0275\u0275text(42, "Created at");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "div", 59);
    \u0275\u0275text(44);
    \u0275\u0275pipe(45, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(46, DispatcherConsignmentsComponent_div_57_div_46_Template, 6, 0, "div", 60)(47, DispatcherConsignmentsComponent_div_57_div_47_Template, 3, 0, "div", 61)(48, DispatcherConsignmentsComponent_div_57_div_48_Template, 3, 0, "div", 62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "div", 63)(50, "button", 64);
    \u0275\u0275listener("click", function DispatcherConsignmentsComponent_div_57_Template_button_click_50_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeDetail());
    });
    \u0275\u0275text(51, "Close");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_11_0;
    let tmp_12_0;
    let tmp_13_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" Consignment #", ctx_r0.selected.consignmentId, " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r0.loadingDetail);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", ctx_r0.badge(ctx_r0.selected.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.selected.status);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r0.selected.farmerName, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(#", ctx_r0.selected.farmerId, ")");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.selected.produceType);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(33, 13, ctx_r0.selected.quantityKg, "1.0-2"), " kg");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(39, 16, ctx_r0.selected.harvestDate, "mediumDate"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(45, 19, ctx_r0.selected.createdAt, "medium"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", (ctx_r0.selected.status == null ? null : (tmp_11_0 = ctx_r0.selected.status.toString()) == null ? null : tmp_11_0.toUpperCase()) === "IN_STORAGE");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r0.selected.status == null ? null : (tmp_12_0 = ctx_r0.selected.status.toString()) == null ? null : tmp_12_0.toUpperCase()) === "IN_TRANSIT");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r0.selected.status == null ? null : (tmp_13_0 = ctx_r0.selected.status.toString()) == null ? null : tmp_13_0.toUpperCase()) === "REGISTERED");
  }
}
var DispatcherConsignmentsComponent = class _DispatcherConsignmentsComponent {
  constructor() {
    this.consignmentService = inject(ConsignmentService);
    this.consignments = [];
    this.selected = null;
    this.loading = false;
    this.loadingDetail = false;
    this.error = "";
    this.statusFilter = "ALL";
    this.searchTerm = "";
    this.statuses = [
      "ALL",
      "REGISTERED",
      "RECEIVED",
      "IN_STORAGE",
      "IN_TRANSIT",
      "DELIVERED",
      "SPOILED",
      "CLOSED"
    ];
  }
  ngOnInit() {
    this.loadList();
  }
  loadList() {
    this.loading = true;
    this.error = "";
    this.consignmentService.list().subscribe({
      next: (list) => {
        this.consignments = (list || []).slice().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || "Failed to load consignments";
        this.loading = false;
      }
    });
  }
  get filtered() {
    let list = this.consignments;
    if (this.statusFilter !== "ALL") {
      list = list.filter((c) => (c.status || "").toString().toUpperCase() === this.statusFilter);
    }
    const q = this.searchTerm.trim().toLowerCase();
    if (q) {
      list = list.filter((c) => String(c.consignmentId).includes(q) || (c.farmerName || "").toLowerCase().includes(q) || (c.produceType || "").toLowerCase().includes(q));
    }
    return list;
  }
  get readyToDispatchCount() {
    return this.consignments.filter((c) => (c.status || "").toString().toUpperCase() === "IN_STORAGE").length;
  }
  get inTransitCount() {
    return this.consignments.filter((c) => (c.status || "").toString().toUpperCase() === "IN_TRANSIT").length;
  }
  openDetail(c) {
    this.selected = c;
    this.loadingDetail = true;
    this.consignmentService.get(c.consignmentId).subscribe({
      next: (fresh) => {
        this.selected = fresh;
        this.loadingDetail = false;
      },
      error: () => {
        this.loadingDetail = false;
      }
    });
  }
  closeDetail() {
    this.selected = null;
  }
  badge(status) {
    switch ((status || "").toString().toUpperCase()) {
      case "REGISTERED":
        return "bg-secondary";
      case "RECEIVED":
        return "bg-info text-dark";
      case "IN_STORAGE":
        return "bg-primary";
      case "IN_TRANSIT":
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
  clearFilters() {
    this.statusFilter = "ALL";
    this.searchTerm = "";
  }
  static {
    this.\u0275fac = function DispatcherConsignmentsComponent_Factory(t) {
      return new (t || _DispatcherConsignmentsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DispatcherConsignmentsComponent, selectors: [["app-dispatcher-consignments"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 58, vars: 12, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], [1, "text-muted"], [1, "badge", "bg-success"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], [1, "row", "g-3", "mb-3"], [1, "col-md-3"], [1, "card", "card-stat", "shadow-sm"], [1, "card-body"], [1, "label"], [1, "value"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#0d6efd"], [1, "card", "card-stat", "shadow-sm", 2, "border-left-color", "#ffc107"], [1, "card", "shadow-sm", "mb-3"], [1, "card-body", "py-3"], [1, "row", "g-2", "align-items-end"], [1, "form-label", "small", "mb-1"], [1, "form-select", "form-select-sm", 3, "ngModelChange", "ngModel"], [3, "value", 4, "ngFor", "ngForOf"], [1, "col-md-6"], ["type", "text", "placeholder", "Filter by ID, farmer name, or produce...", 1, "form-control", "form-control-sm", 3, "ngModelChange", "ngModel"], [1, "col-md-3", "d-flex", "gap-2", "justify-content-end"], [1, "btn", "btn-sm", "btn-outline-secondary", 3, "click"], [1, "bi", "bi-x-circle"], [1, "btn", "btn-sm", "btn-outline-primary", 3, "click", "disabled"], [1, "bi", "bi-arrow-clockwise"], [1, "card", "shadow-sm"], ["class", "text-muted", 4, "ngIf"], ["class", "text-center text-muted py-5", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], ["class", "modal d-block", "tabindex", "-1", "style", "background-color: rgba(0,0,0,0.5);", 4, "ngIf"], [1, "alert", "alert-danger", "py-2", "small"], [3, "value"], [1, "text-center", "text-muted", "py-5"], [1, "bi", "bi-inbox", 2, "font-size", "2.5rem", "opacity", "0.4"], [1, "mb-1", "mt-2"], ["class", "btn btn-sm btn-outline-secondary mt-2", 3, "click", 4, "ngIf"], [1, "btn", "btn-sm", "btn-outline-secondary", "mt-2", 3, "click"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle", "mb-0"], [1, "text-end"], ["style", "cursor:pointer;", 3, "click", 4, "ngFor", "ngForOf"], [1, "text-muted", "small", "mt-2"], [2, "cursor", "pointer", 3, "click"], [1, "text-muted", "d-block"], [1, "badge", 3, "ngClass"], [1, "btn", "btn-sm", "btn-outline-primary", 3, "click"], [1, "bi", "bi-eye"], ["tabindex", "-1", 1, "modal", "d-block", 2, "background-color", "rgba(0,0,0,0.5)"], [1, "modal-dialog", "modal-dialog-centered"], [1, "modal-content"], [1, "modal-header"], [1, "modal-title"], [1, "bi", "bi-box-seam"], ["type", "button", "aria-label", "Close", 1, "btn-close", 3, "click"], [1, "modal-body"], ["class", "text-muted small mb-2", 4, "ngIf"], [1, "row", "mb-2"], [1, "col-5", "text-muted"], [1, "col-7"], ["class", "alert alert-info py-2 small mt-3 mb-0", 4, "ngIf"], ["class", "alert alert-warning py-2 small mt-3 mb-0", 4, "ngIf"], ["class", "alert alert-secondary py-2 small mt-3 mb-0", 4, "ngIf"], [1, "modal-footer"], [1, "btn", "btn-sm", "btn-secondary", 3, "click"], [1, "text-muted", "small", "mb-2"], [1, "alert", "alert-info", "py-2", "small", "mt-3", "mb-0"], [1, "bi", "bi-info-circle"], ["routerLink", "/dispatcher/assignments", 1, "alert-link"], [1, "alert", "alert-warning", "py-2", "small", "mt-3", "mb-0"], [1, "bi", "bi-truck"], [1, "alert", "alert-secondary", "py-2", "small", "mt-3", "mb-0"], [1, "bi", "bi-clock-history"]], template: function DispatcherConsignmentsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div")(2, "h3", 1);
        \u0275\u0275text(3, "Consignments");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "small", 2);
        \u0275\u0275text(5, "Read-only view \u2014 see what's available before assigning loads.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "span", 3);
        \u0275\u0275text(7, "DISPATCHER");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(8, DispatcherConsignmentsComponent_div_8_Template, 2, 1, "div", 4);
        \u0275\u0275elementStart(9, "div", 5)(10, "div", 6)(11, "div", 7)(12, "div", 8)(13, "div", 9);
        \u0275\u0275text(14, "Total Consignments");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "div", 10);
        \u0275\u0275text(16);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(17, "div", 6)(18, "div", 11)(19, "div", 8)(20, "div", 9);
        \u0275\u0275text(21, "Ready to Dispatch");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div", 10);
        \u0275\u0275text(23);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "small", 2);
        \u0275\u0275text(25, "IN_STORAGE");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(26, "div", 6)(27, "div", 12)(28, "div", 8)(29, "div", 9);
        \u0275\u0275text(30, "In Transit");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "div", 10);
        \u0275\u0275text(32);
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(33, "div", 13)(34, "div", 14)(35, "div", 15)(36, "div", 6)(37, "label", 16);
        \u0275\u0275text(38, "Status");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(39, "select", 17);
        \u0275\u0275twoWayListener("ngModelChange", function DispatcherConsignmentsComponent_Template_select_ngModelChange_39_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.statusFilter, $event) || (ctx.statusFilter = $event);
          return $event;
        });
        \u0275\u0275template(40, DispatcherConsignmentsComponent_option_40_Template, 2, 2, "option", 18);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(41, "div", 19)(42, "label", 16);
        \u0275\u0275text(43, "Search");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "input", 20);
        \u0275\u0275twoWayListener("ngModelChange", function DispatcherConsignmentsComponent_Template_input_ngModelChange_44_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.searchTerm, $event) || (ctx.searchTerm = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(45, "div", 21)(46, "button", 22);
        \u0275\u0275listener("click", function DispatcherConsignmentsComponent_Template_button_click_46_listener() {
          return ctx.clearFilters();
        });
        \u0275\u0275element(47, "i", 23);
        \u0275\u0275text(48, " Clear ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(49, "button", 24);
        \u0275\u0275listener("click", function DispatcherConsignmentsComponent_Template_button_click_49_listener() {
          return ctx.loadList();
        });
        \u0275\u0275element(50, "i", 25);
        \u0275\u0275text(51, " Refresh ");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(52, "div", 26)(53, "div", 8);
        \u0275\u0275template(54, DispatcherConsignmentsComponent_div_54_Template, 3, 0, "div", 27)(55, DispatcherConsignmentsComponent_div_55_Template, 5, 1, "div", 28)(56, DispatcherConsignmentsComponent_div_56_Template, 23, 3, "div", 29);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(57, DispatcherConsignmentsComponent_div_57_Template, 52, 22, "div", 30);
      }
      if (rf & 2) {
        \u0275\u0275advance(8);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.consignments.length);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.readyToDispatchCount);
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate(ctx.inTransitCount);
        \u0275\u0275advance(7);
        \u0275\u0275twoWayProperty("ngModel", ctx.statusFilter);
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.statuses);
        \u0275\u0275advance(4);
        \u0275\u0275twoWayProperty("ngModel", ctx.searchTerm);
        \u0275\u0275advance(5);
        \u0275\u0275property("disabled", ctx.loading);
        \u0275\u0275advance(5);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.filtered.length === 0 && !ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.filtered.length > 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.selected);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DecimalPipe, DatePipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DispatcherConsignmentsComponent, { className: "DispatcherConsignmentsComponent", filePath: "src\\app\\features\\dispatcher\\consignments\\consignments.component.ts", lineNumber: 19 });
})();
export {
  DispatcherConsignmentsComponent
};
//# sourceMappingURL=chunk-HLP5DP4L.js.map
