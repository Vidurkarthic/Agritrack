import {
  TransportService
} from "./chunk-WEOSATCZ.js";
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
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QYBCP5YR.js";

// src/app/features/dispatcher/assignments/assignments.component.ts
var _c0 = () => [];
function AssignmentsComponent_option_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngValue", r_r1.routeId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.routeLabel(r_r1));
  }
}
function AssignmentsComponent_button_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 14);
    \u0275\u0275listener("click", function AssignmentsComponent_button_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openCreate());
    });
    \u0275\u0275element(1, "i", 15);
    \u0275\u0275text(2, " New Assignment ");
    \u0275\u0275elementEnd();
  }
}
function AssignmentsComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275element(1, "i", 17);
    \u0275\u0275text(2, " Loading routes...");
    \u0275\u0275elementEnd();
  }
}
function AssignmentsComponent_div_10_Template(rf, ctx) {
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
function AssignmentsComponent_div_11_Template(rf, ctx) {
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
function AssignmentsComponent_div_12_Template(rf, ctx) {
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
function AssignmentsComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23)(2, "h5", 24);
    \u0275\u0275element(3, "i", 25);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 26);
    \u0275\u0275listener("ngSubmit", function AssignmentsComponent_div_13_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitCreate());
    });
    \u0275\u0275elementStart(6, "div", 27)(7, "div", 28)(8, "label", 29);
    \u0275\u0275text(9, "Consignment IDs (comma-separated)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 30);
    \u0275\u0275elementStart(11, "small", 16);
    \u0275\u0275text(12, "Pick one or more consignment IDs to load onto this route.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 31)(14, "label", 29);
    \u0275\u0275text(15, "Total Weight (Kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "input", 32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 33)(18, "button", 34);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 35);
    \u0275\u0275listener("click", function AssignmentsComponent_div_13_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275text(21, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" New Load Assignment \u2014 Route #", ctx_r1.selectedRouteId, "");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.createForm);
    \u0275\u0275advance(13);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.saving ? "Creating..." : "Create");
  }
}
function AssignmentsComponent_div_14_option_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 42);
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
function AssignmentsComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23)(2, "h5", 24);
    \u0275\u0275element(3, "i", 36);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 26);
    \u0275\u0275listener("ngSubmit", function AssignmentsComponent_div_14_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitEdit());
    });
    \u0275\u0275elementStart(6, "div", 27)(7, "div", 37)(8, "label", 29);
    \u0275\u0275text(9, "Consignment IDs");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 31)(12, "label", 29);
    \u0275\u0275text(13, "Total Weight (Kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 39)(16, "label", 29);
    \u0275\u0275text(17, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "select", 40);
    \u0275\u0275template(19, AssignmentsComponent_div_14_option_19_Template, 2, 2, "option", 41);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 33)(21, "button", 34);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 35);
    \u0275\u0275listener("click", function AssignmentsComponent_div_14_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275text(24, "Cancel");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Edit Load Assignment #", ctx_r1.editingId, "");
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.editForm);
    \u0275\u0275advance(14);
    \u0275\u0275property("ngForOf", ctx_r1.statuses);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.saving ? "Saving..." : "Save");
  }
}
function AssignmentsComponent_div_15_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275element(1, "i", 17);
    \u0275\u0275text(2, " Loading assignments...");
    \u0275\u0275elementEnd();
  }
}
function AssignmentsComponent_div_15_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275text(1, " No assignments yet for this route. Click ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3, "New Assignment");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " to add one. ");
    \u0275\u0275elementEnd();
  }
}
function AssignmentsComponent_div_15_div_10_tr_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td")(8, "span", 54);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td", 52)(11, "button", 55);
    \u0275\u0275listener("click", function AssignmentsComponent_div_15_div_10_tr_15_Template_button_click_11_listener() {
      const a_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openEdit(a_r9));
    });
    \u0275\u0275element(12, "i", 56);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const a_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", a_r9.assignmentId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((a_r9.consignmentIds || \u0275\u0275pureFunction0(5, _c0)).join(", "));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", a_r9.totalWeightKg, " Kg");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.assignmentBadge(a_r9.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(a_r9.status);
  }
}
function AssignmentsComponent_div_15_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50)(1, "table", 51)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Consignment IDs");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Total Weight");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 52);
    \u0275\u0275text(13, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "tbody");
    \u0275\u0275template(15, AssignmentsComponent_div_15_div_10_tr_15_Template, 13, 6, "tr", 53);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(15);
    \u0275\u0275property("ngForOf", ctx_r1.assignments);
  }
}
function AssignmentsComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 43)(1, "div", 23)(2, "div", 44)(3, "h6", 45);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 46);
    \u0275\u0275listener("click", function AssignmentsComponent_div_15_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.loadAssignments());
    });
    \u0275\u0275element(6, "i", 17);
    \u0275\u0275text(7, " Refresh ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, AssignmentsComponent_div_15_div_8_Template, 3, 0, "div", 7)(9, AssignmentsComponent_div_15_div_9_Template, 5, 0, "div", 47)(10, AssignmentsComponent_div_15_div_10_Template, 16, 1, "div", 48);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Assignments for Route #", ctx_r1.selectedRouteId, "");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.loadingAssignments);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.loadingAssignments);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loadingAssignments && ctx_r1.assignments.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loadingAssignments && ctx_r1.assignments.length > 0);
  }
}
var ASSIGNMENT_STATUSES = ["ASSIGNED", "LOADED", "IN_TRANSIT", "DELIVERED", "CANCELLED"];
var AssignmentsComponent = class _AssignmentsComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.transport = inject(TransportService);
    this.statuses = ASSIGNMENT_STATUSES;
    this.routes = [];
    this.selectedRouteId = null;
    this.assignments = [];
    this.loading = false;
    this.loadingAssignments = false;
    this.saving = false;
    this.error = "";
    this.success = "";
    this.mode = "none";
    this.editingId = null;
    this.createForm = this.fb.group({
      consignmentIdsCsv: ["", Validators.required],
      totalWeightKg: [0, [Validators.required, Validators.min(0.1)]]
    });
    this.editForm = this.fb.group({
      consignmentIdsCsv: ["", Validators.required],
      totalWeightKg: [0, [Validators.required, Validators.min(0.1)]],
      status: ["ASSIGNED"]
    });
  }
  ngOnInit() {
    this.loading = true;
    this.transport.listRoutes().subscribe({
      next: (rs) => {
        this.routes = rs || [];
        this.loading = false;
        if (this.routes.length > 0)
          this.selectRoute(this.routes[0].routeId);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load routes";
      }
    });
  }
  selectRoute(id) {
    this.selectedRouteId = Number(id);
    this.mode = "none";
    this.editingId = null;
    this.error = "";
    this.success = "";
    this.loadAssignments();
  }
  loadAssignments() {
    if (this.selectedRouteId == null)
      return;
    this.loadingAssignments = true;
    this.transport.listLoadAssignmentsByRoute(this.selectedRouteId).subscribe({
      next: (list) => {
        this.assignments = list || [];
        this.loadingAssignments = false;
      },
      error: (err) => {
        this.loadingAssignments = false;
        this.error = err?.error?.message || "Failed to load assignments";
      }
    });
  }
  openCreate() {
    this.mode = "create";
    this.editingId = null;
    this.error = "";
    this.success = "";
    this.createForm.reset({ consignmentIdsCsv: "", totalWeightKg: 0 });
  }
  submitCreate() {
    if (this.selectedRouteId == null)
      return;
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
    this.transport.createLoadAssignment(this.selectedRouteId, {
      consignmentIds: ids,
      totalWeightKg: Number(this.createForm.value.totalWeightKg)
    }).subscribe({
      next: (a) => {
        this.saving = false;
        this.mode = "none";
        this.success = `Load assignment #${a.assignmentId} created`;
        this.loadAssignments();
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || "Create failed";
      }
    });
  }
  openEdit(a) {
    this.mode = "edit";
    this.editingId = a.assignmentId;
    this.error = "";
    this.success = "";
    this.editForm.patchValue({
      consignmentIdsCsv: (a.consignmentIds || []).join(", "),
      totalWeightKg: a.totalWeightKg,
      status: a.status
    });
  }
  submitEdit() {
    if (this.editingId == null)
      return;
    if (this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }
    const ids = this.parseIds(this.editForm.value.consignmentIdsCsv || "");
    if (ids.length === 0) {
      this.error = "Provide at least one consignment ID";
      return;
    }
    this.saving = true;
    this.transport.updateLoadAssignment(this.editingId, {
      consignmentIds: ids,
      totalWeightKg: Number(this.editForm.value.totalWeightKg),
      status: this.editForm.value.status
    }).subscribe({
      next: (a) => {
        this.saving = false;
        this.mode = "none";
        this.success = `Load assignment #${a.assignmentId} updated`;
        this.loadAssignments();
      },
      error: (err) => {
        this.saving = false;
        const msg = err?.error?.message;
        this.error = msg || `Update failed (HTTP ${err?.status ?? "?"}). Make sure status is one of: ${this.statuses.join(", ")}.`;
      }
    });
  }
  cancel() {
    this.mode = "none";
    this.editingId = null;
    this.error = "";
    this.success = "";
  }
  parseIds(csv) {
    return csv.split(",").map((x) => Number(x.trim())).filter((n) => Number.isFinite(n) && n > 0);
  }
  assignmentBadge(s) {
    switch ((s || "").toUpperCase()) {
      case "ASSIGNED":
        return "bg-secondary";
      case "LOADED":
        return "bg-info text-dark";
      case "IN_TRANSIT":
        return "bg-primary";
      case "DELIVERED":
        return "bg-success";
      case "CANCELLED":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  }
  routeLabel(r) {
    return `Route #${r.routeId} \u2014 ${r.vehicleRegNumber} (${new Date(r.startAt).toLocaleDateString()})`;
  }
  static {
    this.\u0275fac = function AssignmentsComponent_Factory(t) {
      return new (t || _AssignmentsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AssignmentsComponent, selectors: [["app-assignments"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 16, vars: 10, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center", "flex-wrap", "gap-2"], [1, "page-title", "mb-0"], [1, "d-flex", "gap-2", "align-items-center"], [1, "form-label", "mb-0", "me-1"], ["name", "route", 1, "form-select", "form-select-sm", 2, "min-width", "300px", 3, "ngModelChange", "ngModel"], [3, "ngValue", 4, "ngFor", "ngForOf"], ["class", "btn btn-success btn-sm", 3, "click", 4, "ngIf"], ["class", "text-muted", 4, "ngIf"], ["class", "alert alert-warning", 4, "ngIf"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "alert alert-success py-2 small", 4, "ngIf"], ["class", "card shadow-sm mb-3", 4, "ngIf"], ["class", "card shadow-sm", 4, "ngIf"], [3, "ngValue"], [1, "btn", "btn-success", "btn-sm", 3, "click"], [1, "bi", "bi-plus-circle"], [1, "text-muted"], [1, "bi", "bi-arrow-clockwise"], [1, "alert", "alert-warning"], [1, "bi", "bi-exclamation-circle"], [1, "alert", "alert-danger", "py-2", "small"], [1, "alert", "alert-success", "py-2", "small"], [1, "card", "shadow-sm", "mb-3"], [1, "card-body"], [1, "card-title"], [1, "bi", "bi-plus-circle", "text-success"], [3, "ngSubmit", "formGroup"], [1, "row", "g-2"], [1, "col-md-8"], [1, "form-label"], ["formControlName", "consignmentIdsCsv", "placeholder", "e.g. 1, 3, 7", 1, "form-control"], [1, "col-md-4"], ["type", "number", "formControlName", "totalWeightKg", "min", "0.1", "step", "0.1", 1, "form-control"], [1, "mt-3"], [1, "btn", "btn-primary", "me-2", 3, "disabled"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], [1, "bi", "bi-pencil", "text-primary"], [1, "col-md-5"], ["formControlName", "consignmentIdsCsv", 1, "form-control"], [1, "col-md-3"], ["formControlName", "status", 1, "form-select"], [3, "value", 4, "ngFor", "ngForOf"], [3, "value"], [1, "card", "shadow-sm"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-2"], [1, "text-muted", "text-uppercase", "small", "mb-0"], [1, "btn", "btn-sm", "btn-outline-primary", 3, "click", "disabled"], ["class", "text-muted small", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "text-muted", "small"], [1, "table-responsive"], [1, "table", "table-sm", "table-hover", "align-middle"], [1, "text-end"], [4, "ngFor", "ngForOf"], [1, "badge", 3, "ngClass"], ["title", "Edit", 1, "btn", "btn-sm", "btn-outline-primary", 3, "click"], [1, "bi", "bi-pencil"]], template: function AssignmentsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "Load Assignments");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 2)(4, "label", 3);
        \u0275\u0275text(5, "Route:");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "select", 4);
        \u0275\u0275listener("ngModelChange", function AssignmentsComponent_Template_select_ngModelChange_6_listener($event) {
          return ctx.selectRoute($event);
        });
        \u0275\u0275template(7, AssignmentsComponent_option_7_Template, 2, 2, "option", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275template(8, AssignmentsComponent_button_8_Template, 3, 0, "button", 6);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(9, AssignmentsComponent_div_9_Template, 3, 0, "div", 7)(10, AssignmentsComponent_div_10_Template, 6, 0, "div", 8)(11, AssignmentsComponent_div_11_Template, 2, 1, "div", 9)(12, AssignmentsComponent_div_12_Template, 2, 1, "div", 10)(13, AssignmentsComponent_div_13_Template, 22, 4, "div", 11)(14, AssignmentsComponent_div_14_Template, 25, 5, "div", 11)(15, AssignmentsComponent_div_15_Template, 11, 5, "div", 12);
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("ngModel", ctx.selectedRouteId);
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.routes);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.selectedRouteId != null && ctx.mode === "none");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.routes.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.success);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode === "create");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.mode === "edit");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.selectedRouteId != null);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName, FormsModule, NgModel], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AssignmentsComponent, { className: "AssignmentsComponent", filePath: "src\\app\\features\\dispatcher\\assignments\\assignments.component.ts", lineNumber: 17 });
})();
export {
  AssignmentsComponent
};
//# sourceMappingURL=chunk-KVBVJOEX.js.map
