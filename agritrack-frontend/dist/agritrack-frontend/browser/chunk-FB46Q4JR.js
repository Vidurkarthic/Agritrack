import {
  FarmerService
} from "./chunk-F7XGY2JV.js";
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
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QYBCP5YR.js";

// src/app/features/farmer/payments/payments.component.ts
function PaymentsComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "small", 6);
    \u0275\u0275text(2, "Total paid");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "strong", 7);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("\u20B9 ", \u0275\u0275pipeBind2(5, 1, ctx_r0.totalPaid, "1.2-2"), "");
  }
}
function PaymentsComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function PaymentsComponent_div_5_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275element(1, "i", 14);
    \u0275\u0275text(2, " Loading payments...");
    \u0275\u0275elementEnd();
  }
}
function PaymentsComponent_div_5_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1, "No payments yet \u2014 payments appear here once you have delivered consignments.");
    \u0275\u0275elementEnd();
  }
}
function PaymentsComponent_div_5_div_4_tr_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td")(8, "span", 18);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td")(11, "span", 18);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td")(17, "small", 13);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "date");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", p_r2.consignmentId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r2.produceType);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r2.quantityKg);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.consignmentBadge(p_r2.consignmentStatus));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r2.consignmentStatus);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.paymentBadge(p_r2.paymentStatus));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r2.paymentStatus);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u20B9 ", \u0275\u0275pipeBind2(15, 9, p_r2.amountPaid, "1.2-2"), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(p_r2.paidAt ? \u0275\u0275pipeBind2(19, 12, p_r2.paidAt, "medium") : "\u2014");
  }
}
function PaymentsComponent_div_5_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "table", 16)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Consignment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Produce");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Qty (Kg)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Consignment Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Payment Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Amount Paid");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Paid At");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "tbody");
    \u0275\u0275template(19, PaymentsComponent_div_5_div_4_tr_19_Template, 20, 15, "tr", 17);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(19);
    \u0275\u0275property("ngForOf", ctx_r0.payments);
  }
}
function PaymentsComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 10);
    \u0275\u0275template(2, PaymentsComponent_div_5_div_2_Template, 3, 0, "div", 11)(3, PaymentsComponent_div_5_div_3_Template, 2, 0, "div", 11)(4, PaymentsComponent_div_5_div_4_Template, 20, 1, "div", 12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.loading && ctx_r0.payments.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.loading && ctx_r0.payments.length > 0);
  }
}
var PaymentsComponent = class _PaymentsComponent {
  constructor() {
    this.farmerService = inject(FarmerService);
    this.loading = false;
    this.error = "";
    this.farmer = null;
    this.payments = [];
  }
  get totalPaid() {
    return this.payments.reduce((s, p) => s + (Number(p.amountPaid) || 0), 0);
  }
  ngOnInit() {
    this.loading = true;
    this.farmerService.me().subscribe({
      next: (f) => {
        this.farmer = f;
        this.farmerService.payments(f.farmerId).subscribe({
          next: (p) => {
            this.payments = p || [];
            this.loading = false;
          },
          error: (err) => {
            this.loading = false;
            this.error = err?.error?.message || "Failed to load payments";
          }
        });
      },
      error: (err) => {
        this.loading = false;
        if (err?.status === 404) {
          this.error = "No farmer profile yet. Please complete your profile first.";
        } else {
          this.error = err?.error?.message || "Failed to load farmer profile";
        }
      }
    });
  }
  paymentBadge(s) {
    switch ((s || "").toUpperCase()) {
      case "PAID":
        return "bg-success";
      case "PENDING":
        return "bg-warning text-dark";
      case "FAILED":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  }
  consignmentBadge(s) {
    switch ((s || "").toUpperCase()) {
      case "DELIVERED":
        return "bg-success";
      case "IN_TRANSIT":
        return "bg-info text-dark";
      case "AT_WAREHOUSE":
        return "bg-primary";
      case "SPOILED":
        return "bg-danger";
      case "CLOSED":
        return "bg-dark";
      default:
        return "bg-secondary";
    }
  }
  static {
    this.\u0275fac = function PaymentsComponent_Factory(t) {
      return new (t || _PaymentsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaymentsComponent, selectors: [["app-payments"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 6, vars: 3, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], ["class", "text-end", 4, "ngIf"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], ["class", "card shadow-sm", 4, "ngIf"], [1, "text-end"], [1, "text-muted", "d-block"], [1, "text-success"], [1, "alert", "alert-danger", "py-2", "small"], [1, "card", "shadow-sm"], [1, "card-body"], ["class", "text-muted", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "text-muted"], [1, "bi", "bi-arrow-clockwise"], [1, "table-responsive"], [1, "table", "table-hover", "align-middle"], [4, "ngFor", "ngForOf"], [1, "badge", 3, "ngClass"]], template: function PaymentsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, "Payments");
        \u0275\u0275elementEnd();
        \u0275\u0275template(3, PaymentsComponent_div_3_Template, 6, 4, "div", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, PaymentsComponent_div_4_Template, 2, 1, "div", 3)(5, PaymentsComponent_div_5_Template, 5, 3, "div", 4);
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.payments.length > 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.error);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DecimalPipe, DatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaymentsComponent, { className: "PaymentsComponent", filePath: "src\\app\\features\\farmer\\payments\\payments.component.ts", lineNumber: 12 });
})();
export {
  PaymentsComponent
};
//# sourceMappingURL=chunk-FB46Q4JR.js.map
