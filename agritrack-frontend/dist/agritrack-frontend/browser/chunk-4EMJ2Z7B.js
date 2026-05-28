import {
  NotificationService
} from "./chunk-WFUEFSJO.js";
import {
  NotificationSignalService
} from "./chunk-FCKGAL6L.js";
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
  merge,
  startWith,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassProp,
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

// src/app/features/shared/notifications/notifications.component.ts
function NotificationsComponent_small_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", ctx_r0.unreadCount, " unread)");
  }
}
function NotificationsComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function NotificationsComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275element(1, "i", 4);
    \u0275\u0275text(2, " Loading...");
    \u0275\u0275elementEnd();
  }
}
function NotificationsComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275text(1, "No notifications yet.");
    \u0275\u0275elementEnd();
  }
}
function NotificationsComponent_div_12_div_1_button_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function NotificationsComponent_div_12_div_1_button_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const n_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.markRead(n_r3));
    });
    \u0275\u0275element(1, "i", 20);
    \u0275\u0275elementEnd();
  }
}
function NotificationsComponent_div_12_div_1_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1, "read");
    \u0275\u0275elementEnd();
  }
}
function NotificationsComponent_div_12_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 14)(2, "div", 15)(3, "span", 16);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "small", 9);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "small", 9);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, NotificationsComponent_div_12_div_1_button_12_Template, 2, 0, "button", 17)(13, NotificationsComponent_div_12_div_1_span_13_Template, 2, 0, "span", 18);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("fw-bold", (n_r3.status || "").toUpperCase() === "UNREAD");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r0.categoryBadge(n_r3.category));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(n_r3.category);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 9, n_r3.createdAt, "short"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("\xB7 Entity #", n_r3.entityId, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r3.message);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (n_r3.status || "").toUpperCase() === "UNREAD");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (n_r3.status || "").toUpperCase() === "READ");
  }
}
function NotificationsComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275template(1, NotificationsComponent_div_12_div_1_Template, 14, 12, "div", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.notifications);
  }
}
var NotificationsComponent = class _NotificationsComponent {
  constructor() {
    this.notif = inject(NotificationService);
    this.bus = inject(NotificationSignalService);
    this.auth = inject(AuthService);
    this.user = this.auth.currentUser();
    this.notifications = [];
    this.loading = false;
    this.error = "";
  }
  get unreadCount() {
    return this.notifications.filter((n) => (n.status || "").toUpperCase() === "UNREAD").length;
  }
  ngOnInit() {
    this.sub = merge(this.bus.refresh$).pipe(startWith(0)).subscribe(() => this.load());
  }
  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
  load() {
    this.loading = true;
    this.error = "";
    this.notif.listNotifications().subscribe({
      next: (list) => {
        const all = list || [];
        this.notifications = this.user ? all.filter((n) => n.userId === this.user.userId) : all;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || "Failed to load notifications";
      }
    });
  }
  markRead(n) {
    if ((n.status || "").toUpperCase() === "READ")
      return;
    this.notif.markRead(n.notificationId).subscribe({
      next: () => {
        n.status = "READ";
      },
      error: (err) => {
        this.error = err?.error?.message || "Mark-read failed";
      }
    });
  }
  categoryBadge(c) {
    switch ((c || "").toUpperCase()) {
      case "CONSIGNMENT":
        return "bg-success";
      case "WAREHOUSE":
        return "bg-info text-dark";
      case "TRANSPORT":
        return "bg-primary";
      case "DELIVERY":
        return "bg-warning text-dark";
      default:
        return "bg-secondary";
    }
  }
  static {
    this.\u0275fac = function NotificationsComponent_Factory(t) {
      return new (t || _NotificationsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NotificationsComponent, selectors: [["app-notifications"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 13, vars: 6, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], ["class", "text-muted", 4, "ngIf"], [1, "btn", "btn-outline-primary", "btn-sm", 3, "click", "disabled"], [1, "bi", "bi-arrow-clockwise"], ["class", "alert alert-danger py-2 small", 4, "ngIf"], [1, "card", "shadow-sm"], [1, "card-body"], ["class", "list-group list-group-flush", 4, "ngIf"], [1, "text-muted"], [1, "alert", "alert-danger", "py-2", "small"], [1, "list-group", "list-group-flush"], ["class", "list-group-item d-flex justify-content-between align-items-start", 3, "fw-bold", 4, "ngFor", "ngForOf"], [1, "list-group-item", "d-flex", "justify-content-between", "align-items-start"], [1, "me-3"], [1, "d-flex", "gap-2", "align-items-center", "mb-1"], [1, "badge", 3, "ngClass"], ["class", "btn btn-sm btn-outline-success", "title", "Mark as read", 3, "click", 4, "ngIf"], ["class", "badge bg-light text-muted", 4, "ngIf"], ["title", "Mark as read", 1, "btn", "btn-sm", "btn-outline-success", 3, "click"], [1, "bi", "bi-check2"], [1, "badge", "bg-light", "text-muted"]], template: function NotificationsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2, " Notifications ");
        \u0275\u0275template(3, NotificationsComponent_small_3_Template, 2, 1, "small", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "button", 3);
        \u0275\u0275listener("click", function NotificationsComponent_Template_button_click_4_listener() {
          return ctx.load();
        });
        \u0275\u0275element(5, "i", 4);
        \u0275\u0275text(6, " Refresh ");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(7, NotificationsComponent_div_7_Template, 2, 1, "div", 5);
        \u0275\u0275elementStart(8, "div", 6)(9, "div", 7);
        \u0275\u0275template(10, NotificationsComponent_div_10_Template, 3, 0, "div", 2)(11, NotificationsComponent_div_11_Template, 2, 0, "div", 2)(12, NotificationsComponent_div_12_Template, 2, 1, "div", 8);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.unreadCount > 0);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.loading);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.notifications.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.notifications.length > 0);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NotificationsComponent, { className: "NotificationsComponent", filePath: "src\\app\\features\\shared\\notifications\\notifications.component.ts", lineNumber: 15 });
})();
export {
  NotificationsComponent
};
//# sourceMappingURL=chunk-4EMJ2Z7B.js.map
