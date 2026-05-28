import {
  ConsignmentService
} from "./chunk-4SCQPHS4.js";
import {
  FarmerService
} from "./chunk-F7XGY2JV.js";
import {
  RouterLink
} from "./chunk-EZ2KDHHB.js";
import {
  AuthService
} from "./chunk-VM3XSDZY.js";
import "./chunk-UNDL5YA3.js";
import "./chunk-DZZWG5BW.js";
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
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QYBCP5YR.js";

// src/app/features/farmer/dashboard/farmer-dashboard.component.ts
function FarmerDashboardComponent_small_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 10);
    \u0275\u0275element(1, "i", 11);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.farmer.farmLocation, " ");
  }
}
function FarmerDashboardComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275element(1, "i", 13);
    \u0275\u0275elementStart(2, "div", 14)(3, "strong");
    \u0275\u0275text(4, "Complete your farmer profile");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 15);
    \u0275\u0275text(6, "You need to set up your profile to start using AgriTrack.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "a", 16);
    \u0275\u0275text(8, " Go to Profile ");
    \u0275\u0275element(9, "i", 17);
    \u0275\u0275elementEnd()();
  }
}
function FarmerDashboardComponent_div_12_div_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275element(1, "div", 43);
    \u0275\u0275elementStart(2, "div");
    \u0275\u0275text(3, "Loading consignments...");
    \u0275\u0275elementEnd()();
  }
}
function FarmerDashboardComponent_div_12_div_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44);
    \u0275\u0275element(1, "i", 45);
    \u0275\u0275elementStart(2, "h6", 46);
    \u0275\u0275text(3, "No consignments yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 47);
    \u0275\u0275text(5, "Start by creating your first produce shipment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 48);
    \u0275\u0275element(7, "i", 49);
    \u0275\u0275text(8, " Create First Consignment ");
    \u0275\u0275elementEnd()();
  }
}
function FarmerDashboardComponent_div_12_div_65_tr_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 53)(2, "span", 56);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td")(5, "div", 57)(6, "span", 58);
    \u0275\u0275element(7, "i", 59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 60);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "td")(11, "strong");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "small", 10);
    \u0275\u0275text(14, "kg");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td")(16, "span", 61);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td", 54)(19, "small", 10);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "date");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const c_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("#", c_r2.consignmentId, "");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(c_r2.produceType);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r2.quantityKg);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r0.statusBadge(c_r2.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", c_r2.status, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(21, 6, c_r2.createdAt, "short"));
  }
}
function FarmerDashboardComponent_div_12_div_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50)(1, "table", 51)(2, "thead", 52)(3, "tr")(4, "th", 53);
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Produce");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Qty (Kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 54);
    \u0275\u0275text(13, "Created");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "tbody");
    \u0275\u0275template(15, FarmerDashboardComponent_div_12_div_65_tr_15_Template, 22, 9, "tr", 55);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(15);
    \u0275\u0275property("ngForOf", ctx_r0.recent);
  }
}
function FarmerDashboardComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 18)(2, "div", 19)(3, "div", 20)(4, "div", 21)(5, "div", 22);
    \u0275\u0275element(6, "i", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div")(8, "div", 24);
    \u0275\u0275text(9, "Total Consignments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 25);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 26);
    \u0275\u0275text(13, "All time");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(14, "div", 19)(15, "div", 27)(16, "div", 21)(17, "div", 22);
    \u0275\u0275element(18, "i", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div")(20, "div", 24);
    \u0275\u0275text(21, "In Transit / Warehouse");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 25);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 26);
    \u0275\u0275text(25, "Currently moving");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(26, "div", 19)(27, "div", 29)(28, "div", 21)(29, "div", 22);
    \u0275\u0275element(30, "i", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div")(32, "div", 24);
    \u0275\u0275text(33, "Spoiled");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 25);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div", 26);
    \u0275\u0275text(37, "Reported losses");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(38, "div", 19)(39, "div", 31)(40, "div", 21)(41, "div", 22);
    \u0275\u0275element(42, "i", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "div")(44, "div", 24);
    \u0275\u0275text(45, "Total Payments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "div", 25);
    \u0275\u0275text(47);
    \u0275\u0275pipe(48, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "div", 26);
    \u0275\u0275text(50, "Received earnings");
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementStart(51, "div", 33)(52, "div", 34)(53, "div")(54, "h5", 35);
    \u0275\u0275element(55, "i", 36);
    \u0275\u0275text(56, "Recent Consignments ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "small", 10);
    \u0275\u0275text(58, "Your latest produce shipments");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(59, "a", 37);
    \u0275\u0275text(60, " View All ");
    \u0275\u0275element(61, "i", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "div", 38);
    \u0275\u0275template(63, FarmerDashboardComponent_div_12_div_63_Template, 4, 0, "div", 39)(64, FarmerDashboardComponent_div_12_div_64_Template, 9, 0, "div", 40)(65, FarmerDashboardComponent_div_12_div_65_Template, 16, 1, "div", 41);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(ctx_r0.consignments.length);
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate(ctx_r0.count("IN_TRANSIT") + ctx_r0.count("AT_WAREHOUSE"));
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate(ctx_r0.count("SPOILED"));
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate1("\u20B9", \u0275\u0275pipeBind2(48, 7, ctx_r0.totalPayments, "1.0-0"), "");
    \u0275\u0275advance(16);
    \u0275\u0275property("ngIf", ctx_r0.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.loading && ctx_r0.recent.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.loading && ctx_r0.recent.length > 0);
  }
}
var FarmerDashboardComponent = class _FarmerDashboardComponent {
  constructor() {
    this.farmerService = inject(FarmerService);
    this.consignmentService = inject(ConsignmentService);
    this.auth = inject(AuthService);
    this.user = this.auth.currentUser();
    this.farmer = null;
    this.noProfile = false;
    this.loading = false;
    this.consignments = [];
    this.totalPayments = 0;
  }
  get recent() {
    return [...this.consignments].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);
  }
  count(status) {
    return this.consignments.filter((c) => c.status === status).length;
  }
  totalKg() {
    return this.consignments.reduce((s, c) => s + (Number(c.quantityKg) || 0), 0);
  }
  ngOnInit() {
    this.loading = true;
    this.farmerService.me().subscribe({
      next: (f) => {
        this.farmer = f;
        this.consignmentService.list().subscribe({
          next: (list) => {
            this.consignments = list.filter((c) => c.farmerId === f.farmerId);
            this.farmerService.payments(f.farmerId).subscribe({
              next: (p) => {
                this.totalPayments = (p || []).reduce((s, x) => s + (Number(x.amountPaid) || 0), 0);
                this.loading = false;
              },
              error: () => {
                this.loading = false;
              }
            });
          },
          error: () => {
            this.loading = false;
          }
        });
      },
      error: (err) => {
        this.loading = false;
        if (err?.status === 404) {
          this.noProfile = true;
        }
      }
    });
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
    this.\u0275fac = function FarmerDashboardComponent_Factory(t) {
      return new (t || _FarmerDashboardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FarmerDashboardComponent, selectors: [["app-farmer-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 13, vars: 4, consts: [[1, "d-flex", "justify-content-between", "align-items-center", "flex-wrap", "gap-3", "mb-4"], [1, "d-flex", "align-items-center", "gap-3"], [1, "dash-icon-box"], [1, "bi", "bi-tree-fill"], [1, "fw-bold", "text-success-dark", "mb-0"], ["class", "text-muted", 4, "ngIf"], [1, "badge", "role-badge", "px-3", "py-2"], [1, "bi", "bi-person-badge-fill", "me-1"], ["class", "alert alert-warning d-flex align-items-center gap-3 rounded-3 shadow-sm border-0 mb-4", 4, "ngIf"], [4, "ngIf"], [1, "text-muted"], [1, "bi", "bi-geo-alt-fill", "text-success"], [1, "alert", "alert-warning", "d-flex", "align-items-center", "gap-3", "rounded-3", "shadow-sm", "border-0", "mb-4"], [1, "bi", "bi-exclamation-triangle-fill", "fs-3", "text-warning"], [1, "flex-grow-1"], [1, "small", "text-muted"], ["routerLink", "/farmer/profile", 1, "btn", "btn-warning", "btn-sm", "fw-semibold"], [1, "bi", "bi-arrow-right", "ms-1"], [1, "row", "g-3", "mb-4"], [1, "col-md-6", "col-xl-3"], [1, "card", "stat-card", "stat-green", "shadow-sm", "border-0", "h-100"], [1, "card-body", "d-flex", "align-items-center", "gap-3"], [1, "stat-icon"], [1, "bi", "bi-box-seam-fill"], [1, "text-muted", "small", "fw-semibold", "text-uppercase"], [1, "fs-3", "fw-bold", "text-success-dark"], [1, "text-muted", "small"], [1, "card", "stat-card", "stat-blue", "shadow-sm", "border-0", "h-100"], [1, "bi", "bi-truck"], [1, "card", "stat-card", "stat-red", "shadow-sm", "border-0", "h-100"], [1, "bi", "bi-exclamation-octagon-fill"], [1, "card", "stat-card", "stat-gold", "shadow-sm", "border-0", "h-100"], [1, "bi", "bi-cash-coin"], [1, "card", "shadow-sm", "border-0", "rounded-3"], [1, "card-header", "bg-white", "border-bottom", "py-3", "d-flex", "justify-content-between", "align-items-center", "flex-wrap", "gap-2"], [1, "mb-0", "fw-bold", "text-success-dark"], [1, "bi", "bi-clock-history", "text-success", "me-2"], ["routerLink", "/farmer/consignments", 1, "btn", "btn-sm", "btn-soft-success", "fw-semibold"], [1, "card-body", "p-0"], ["class", "text-center py-5 text-muted", 4, "ngIf"], ["class", "text-center py-5", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "text-center", "py-5", "text-muted"], ["role", "status", 1, "spinner-border", "text-success", "mb-2"], [1, "text-center", "py-5"], [1, "bi", "bi-inbox", "display-4", "text-success-light"], [1, "fw-bold", "text-success-dark", "mt-2", "mb-1"], [1, "text-muted", "small", "mb-3"], ["routerLink", "/farmer/consignments", 1, "btn", "btn-soft-success", "fw-semibold"], [1, "bi", "bi-plus-circle", "me-1"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle", "mb-0"], [1, "table-light"], [1, "ps-4"], [1, "pe-4"], [4, "ngFor", "ngForOf"], [1, "fw-semibold", "text-success"], [1, "d-flex", "align-items-center", "gap-2"], [1, "produce-icon"], [1, "bi", "bi-basket-fill"], [1, "fw-semibold"], [1, "badge", "rounded-pill", "status-pill", 3, "ngClass"]], template: function FarmerDashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
        \u0275\u0275element(3, "i", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div")(5, "h3", 4);
        \u0275\u0275text(6);
        \u0275\u0275elementEnd();
        \u0275\u0275template(7, FarmerDashboardComponent_small_7_Template, 3, 1, "small", 5);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "span", 6);
        \u0275\u0275element(9, "i", 7);
        \u0275\u0275text(10, " FARMER ");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(11, FarmerDashboardComponent_div_11_Template, 10, 0, "div", 8)(12, FarmerDashboardComponent_div_12_Template, 66, 10, "div", 9);
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1("Welcome, ", ctx.user == null ? null : ctx.user.name, "");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.farmer);
        \u0275\u0275advance(4);
        \u0275\u0275property("ngIf", ctx.noProfile);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.noProfile);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DecimalPipe, DatePipe, RouterLink], styles: ["\n\n.text-success-dark[_ngcontent-%COMP%] {\n  color: #1B4332;\n}\n.text-success-light[_ngcontent-%COMP%] {\n  color: #D8F3DC;\n}\n.dash-icon-box[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  background:\n    linear-gradient(\n      135deg,\n      #2D6A4F,\n      #52B788);\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 1.5rem;\n  box-shadow: 0 8px 20px rgba(45, 106, 79, 0.25);\n}\n.role-badge[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #2D6A4F,\n      #52B788);\n  color: #fff;\n  font-size: 0.78rem;\n  letter-spacing: 0.5px;\n  border-radius: 999px;\n  box-shadow: 0 4px 12px rgba(45, 106, 79, 0.2);\n}\n.stat-card[_ngcontent-%COMP%] {\n  border-radius: 14px;\n  border-left: 4px solid #52B788 !important;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 10px 24px rgba(27, 67, 50, 0.1) !important;\n}\n.stat-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.4rem;\n  flex-shrink: 0;\n}\n.stat-green[_ngcontent-%COMP%] {\n  border-left-color: #52B788 !important;\n}\n.stat-green[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: #D8F3DC;\n  color: #2D6A4F;\n}\n.stat-blue[_ngcontent-%COMP%] {\n  border-left-color: #1B7AAB !important;\n}\n.stat-blue[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: #E3F2FD;\n  color: #1B7AAB;\n}\n.stat-red[_ngcontent-%COMP%] {\n  border-left-color: #C0392B !important;\n}\n.stat-red[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: #FDECEA;\n  color: #C0392B;\n}\n.stat-gold[_ngcontent-%COMP%] {\n  border-left-color: #E6A23C !important;\n}\n.stat-gold[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: #FDF6E3;\n  color: #B88A45;\n}\n.btn-soft-success[_ngcontent-%COMP%] {\n  background: #D8F3DC;\n  color: #2D6A4F;\n  border: 1px solid rgba(82, 183, 136, 0.3);\n  transition: all 0.2s ease;\n}\n.btn-soft-success[_ngcontent-%COMP%]:hover {\n  background: #2D6A4F;\n  color: #fff;\n  border-color: #2D6A4F;\n}\n.produce-icon[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  background: #D8F3DC;\n  color: #2D6A4F;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.9rem;\n}\n.status-pill[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 600;\n  padding: 0.4em 0.8em;\n  letter-spacing: 0.3px;\n}\n.status-pill.bg-success[_ngcontent-%COMP%], .status-pill.bg-primary[_ngcontent-%COMP%] {\n  background: #D8F3DC !important;\n  color: #2D6A4F !important;\n}\n.status-pill.bg-info[_ngcontent-%COMP%] {\n  background: #E3F2FD !important;\n  color: #1B7AAB !important;\n}\n.status-pill.bg-warning[_ngcontent-%COMP%] {\n  background: #FDF6E3 !important;\n  color: #B88A45 !important;\n}\n.status-pill.bg-danger[_ngcontent-%COMP%] {\n  background: #FDECEA !important;\n  color: #C0392B !important;\n}\n.status-pill.bg-secondary[_ngcontent-%COMP%] {\n  background: #ECEFF1 !important;\n  color: #546E7A !important;\n}\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background-color: rgba(82, 183, 136, 0.05);\n}\n/*# sourceMappingURL=farmer-dashboard.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FarmerDashboardComponent, { className: "FarmerDashboardComponent", filePath: "src\\app\\features\\farmer\\dashboard\\farmer-dashboard.component.ts", lineNumber: 17 });
})();
export {
  FarmerDashboardComponent
};
//# sourceMappingURL=chunk-VKCICMWN.js.map
