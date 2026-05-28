import {
  NotificationService
} from "./chunk-WFUEFSJO.js";
import {
  NotificationSignalService
} from "./chunk-FCKGAL6L.js";
import {
  ROLE_HOME
} from "./chunk-3CXLAAYJ.js";
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from "./chunk-EZ2KDHHB.js";
import {
  AuthService
} from "./chunk-VM3XSDZY.js";
import "./chunk-UNDL5YA3.js";
import "./chunk-DZZWG5BW.js";
import {
  CommonModule,
  NgClass,
  NgForOf,
  NgIf,
  SlicePipe,
  inject,
  interval,
  merge,
  startWith,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMapInterpolate1,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QYBCP5YR.js";

// src/app/core/models/nav.model.ts
var ROLE_NAV = {
  FARMER: [
    { label: "Dashboard", icon: "bi-house-door", path: "", title: "Farmer Dashboard" },
    { label: "My Profile", icon: "bi-person-badge", path: "profile", title: "My Profile" },
    { label: "Consignments", icon: "bi-box-seam", path: "consignments", title: "My Consignments" },
    { label: "Intake Receipts", icon: "bi-receipt", path: "receipts", title: "Intake Receipts" },
    { label: "Payments", icon: "bi-currency-rupee", path: "payments", title: "Payments" },
    { label: "Notifications", icon: "bi-bell", path: "notifications", title: "Notifications" }
  ],
  WAREHOUSE: [
    { label: "Dashboard", icon: "bi-house-door", path: "", title: "Warehouse Dashboard" },
    { label: "Storage Slots", icon: "bi-grid-3x3-gap", path: "slots", title: "Storage Slots" },
    { label: "Condition Logs", icon: "bi-thermometer-half", path: "conditions", title: "Cold-Chain Condition Logs" },
    { label: "Stock Movements", icon: "bi-arrow-left-right", path: "movements", title: "Stock Movements" },
    { label: "Notifications", icon: "bi-bell", path: "notifications", title: "Notifications" }
  ],
  DISPATCHER: [
    { label: "Dashboard", icon: "bi-house-door", path: "", title: "Dispatcher Dashboard" },
    { label: "Consignments", icon: "bi-box-seam", path: "consignments", title: "Consignments" },
    { label: "Routes", icon: "bi-signpost-split", path: "routes", title: "Route Plans" },
    { label: "Load Assignments", icon: "bi-boxes", path: "assignments", title: "Load Assignments" },
    { label: "Delivery Manifests", icon: "bi-clipboard-data", path: "manifests", title: "Delivery Manifests" },
    { label: "Route Conflicts", icon: "bi-exclamation-triangle", path: "conflicts", title: "Route Conflicts" },
    { label: "Notifications", icon: "bi-bell", path: "notifications", title: "Notifications" }
  ],
  DRIVER: [
    { label: "Dashboard", icon: "bi-house-door", path: "", title: "Driver Dashboard" },
    { label: "My Manifests", icon: "bi-clipboard-check", path: "manifests", title: "My Delivery Manifests" },
    { label: "Trip Log", icon: "bi-geo-alt", path: "trips", title: "Trip Log" },
    { label: "Notifications", icon: "bi-bell", path: "notifications", title: "Notifications" }
  ],
  INSPECTOR: [
    { label: "Dashboard", icon: "bi-house-door", path: "", title: "Inspector Dashboard" },
    { label: "Inspections", icon: "bi-search", path: "inspections", title: "Quality Inspections" },
    { label: "Spoilage Records", icon: "bi-x-octagon", path: "spoilage", title: "Spoilage Records" },
    { label: "Certificates", icon: "bi-patch-check", path: "certificates", title: "Compliance Certificates" },
    { label: "Notifications", icon: "bi-bell", path: "notifications", title: "Notifications" }
  ],
  BUYER: [
    { label: "Dashboard", icon: "bi-house-door", path: "", title: "Buyer Dashboard" },
    { label: "Manifests", icon: "bi-clipboard-data", path: "manifests", title: "Incoming Manifests" },
    { label: "My Receipts", icon: "bi-receipt", path: "receipts", title: "My Proof of Receipt" },
    { label: "Notifications", icon: "bi-bell", path: "notifications", title: "Notifications" }
  ],
  ADMIN: [
    { label: "Dashboard", icon: "bi-house-door", path: "", title: "Admin Dashboard" },
    { label: "Users", icon: "bi-people", path: "users", title: "User Management" },
    { label: "Warehouses", icon: "bi-building", path: "warehouses", title: "Warehouse Registry" },
    { label: "Vehicles", icon: "bi-truck", path: "vehicles", title: "Vehicle Registry" },
    { label: "Reports", icon: "bi-graph-up", path: "reports", title: "Reports" },
    { label: "KPIs", icon: "bi-speedometer2", path: "kpis", title: "KPIs" },
    { label: "Audit Logs", icon: "bi-shield-lock", path: "audit-logs", title: "Audit Logs" },
    { label: "Notifications", icon: "bi-bell", path: "notifications", title: "Notifications" }
  ],
  AUDITOR: [
    { label: "Dashboard", icon: "bi-house-door", path: "", title: "Auditor Dashboard" },
    { label: "Audit Logs", icon: "bi-shield-lock", path: "audit-logs", title: "Audit Logs" },
    { label: "Audit Packages", icon: "bi-archive", path: "packages", title: "Audit Packages" },
    { label: "Certificates", icon: "bi-patch-check", path: "certificates", title: "Compliance Certificates" },
    { label: "Reports", icon: "bi-graph-up", path: "reports", title: "Reports" },
    { label: "Notifications", icon: "bi-bell", path: "notifications", title: "Notifications" }
  ]
};

// src/app/shared/notification-bell/notification-bell.component.ts
function NotificationBellComponent_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.unreadCount > 99 ? "99+" : ctx_r0.unreadCount, " ");
  }
}
function NotificationBellComponent_div_4_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r0.unreadCount, " new");
  }
}
function NotificationBellComponent_div_4_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "div", 19);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Loading notifications...");
    \u0275\u0275elementEnd()();
  }
}
function NotificationBellComponent_div_4_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "i", 20);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "No notifications yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "small");
    \u0275\u0275text(5, "You're all caught up!");
    \u0275\u0275elementEnd()();
  }
}
function NotificationBellComponent_div_4_button_10_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 27);
  }
}
function NotificationBellComponent_div_4_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function NotificationBellComponent_div_4_button_10_Template_button_click_0_listener() {
      const n_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.markRead(n_r4));
    });
    \u0275\u0275elementStart(1, "div", 22)(2, "span", 23);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 24);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 25);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, NotificationBellComponent_div_4_button_10_span_8_Template, 1, 0, "span", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("notif-item-unread", ctx_r0.isUnread(n_r4));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.categoryBadge(n_r4.category));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", n_r4.category, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.relativeTime(n_r4.createdAt));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r4.message);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.isUnread(n_r4));
  }
}
function NotificationBellComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "div", 8);
    \u0275\u0275element(3, "i", 9);
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Notifications");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, NotificationBellComponent_div_4_span_6_Template, 2, 1, "span", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 11);
    \u0275\u0275template(8, NotificationBellComponent_div_4_div_8_Template, 4, 0, "div", 12)(9, NotificationBellComponent_div_4_div_9_Template, 6, 0, "div", 12)(10, NotificationBellComponent_div_4_button_10_Template, 9, 7, "button", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 14)(12, "a", 15);
    \u0275\u0275listener("click", function NotificationBellComponent_div_4_Template_a_click_12_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.open = false);
    });
    \u0275\u0275element(13, "i", 16);
    \u0275\u0275text(14, " View all notifications ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r0.unreadCount > 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.loading && ctx_r0.notifications.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.loading && ctx_r0.notifications.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.recent);
  }
}
var NotificationBellComponent = class _NotificationBellComponent {
  constructor() {
    this.notif = inject(NotificationService);
    this.bus = inject(NotificationSignalService);
    this.auth = inject(AuthService);
    this.user = this.auth.currentUser();
    this.notifications = [];
    this.open = false;
    this.loading = false;
  }
  get unreadCount() {
    return this.notifications.filter((n) => this.isUnread(n)).length;
  }
  get recent() {
    return [...this.notifications].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 8);
  }
  ngOnInit() {
    this.sub = merge(interval(8e3), this.bus.refresh$).pipe(startWith(0)).subscribe(() => this.load());
  }
  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
  load() {
    this.loading = true;
    this.notif.listNotifications().subscribe({
      next: (list) => {
        const all = list || [];
        this.notifications = this.user ? all.filter((n) => n.userId === this.user.userId) : all;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
  togglePanel() {
    this.open = !this.open;
  }
  isUnread(n) {
    return (n.status || "").toUpperCase() !== "READ";
  }
  markRead(n) {
    if (!this.isUnread(n))
      return;
    this.notif.markRead(n.notificationId).subscribe({
      next: () => {
        n.status = "READ";
      }
    });
  }
  categoryBadge(c) {
    switch ((c || "").toUpperCase()) {
      case "CONSIGNMENT":
        return "cat-consignment";
      case "WAREHOUSE":
        return "cat-warehouse";
      case "TRANSPORT":
        return "cat-transport";
      case "DELIVERY":
        return "cat-delivery";
      default:
        return "cat-default";
    }
  }
  relativeTime(iso) {
    if (!iso)
      return "";
    const diff = (Date.now() - new Date(iso).getTime()) / 1e3;
    if (diff < 60)
      return Math.max(1, Math.floor(diff)) + "s ago";
    if (diff < 3600)
      return Math.floor(diff / 60) + "m ago";
    if (diff < 86400)
      return Math.floor(diff / 3600) + "h ago";
    return Math.floor(diff / 86400) + "d ago";
  }
  onDocClick() {
    this.open = false;
  }
  static {
    this.\u0275fac = function NotificationBellComponent_Factory(t) {
      return new (t || _NotificationBellComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NotificationBellComponent, selectors: [["app-notification-bell"]], hostBindings: function NotificationBellComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function NotificationBellComponent_click_HostBindingHandler() {
          return ctx.onDocClick();
        }, false, \u0275\u0275resolveDocument);
      }
    }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 5, vars: 5, consts: [[1, "notif-wrapper", 3, "click"], ["title", "Notifications", 1, "notif-bell-btn", 3, "click"], [1, "bi", "bi-bell-fill"], ["class", "notif-badge", 4, "ngIf"], ["class", "notif-panel", 4, "ngIf"], [1, "notif-badge"], [1, "notif-panel"], [1, "notif-panel-header"], [1, "notif-panel-title"], [1, "bi", "bi-bell"], ["class", "notif-unread-pill", 4, "ngIf"], [1, "notif-panel-list"], ["class", "notif-empty", 4, "ngIf"], ["class", "notif-item", 3, "notif-item-unread", "click", 4, "ngFor", "ngForOf"], [1, "notif-panel-footer"], ["routerLink", "notifications", 3, "click"], [1, "bi", "bi-list-ul"], [1, "notif-unread-pill"], [1, "notif-empty"], [1, "notif-spinner"], [1, "bi", "bi-inbox"], [1, "notif-item", 3, "click"], [1, "notif-item-top"], [1, "notif-category", 3, "ngClass"], [1, "notif-time"], [1, "notif-message"], ["class", "notif-dot", 4, "ngIf"], [1, "notif-dot"]], template: function NotificationBellComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275listener("click", function NotificationBellComponent_Template_div_click_0_listener($event) {
          return $event.stopPropagation();
        });
        \u0275\u0275elementStart(1, "button", 1);
        \u0275\u0275listener("click", function NotificationBellComponent_Template_button_click_1_listener() {
          return ctx.togglePanel();
        });
        \u0275\u0275element(2, "i", 2);
        \u0275\u0275template(3, NotificationBellComponent_span_3_Template, 2, 1, "span", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, NotificationBellComponent_div_4_Template, 15, 4, "div", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275classProp("has-unread", ctx.unreadCount > 0);
        \u0275\u0275attribute("aria-expanded", ctx.open);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.unreadCount > 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.open);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NotificationBellComponent, { className: "NotificationBellComponent", filePath: "src\\app\\shared\\notification-bell\\notification-bell.component.ts", lineNumber: 217 });
})();

// src/app/layouts/main-layout/main-layout.component.ts
var _c0 = (a0) => ({ exact: a0 });
function MainLayoutComponent_a_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 26);
    \u0275\u0275element(1, "i");
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", ctx_r1.fullPath(item_r1))("routerLinkActiveOptions", \u0275\u0275pureFunction1(6, _c0, item_r1.path === ""));
    \u0275\u0275advance();
    \u0275\u0275classMapInterpolate1("bi ", item_r1.icon, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.label);
  }
}
var MainLayoutComponent = class _MainLayoutComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.router = inject(Router);
    this.user = this.auth.currentUser();
    this.navItems = [];
    this.roleHome = "";
    const role = this.user?.role;
    if (role) {
      this.navItems = ROLE_NAV[role];
      this.roleHome = ROLE_HOME[role];
    }
  }
  fullPath(item) {
    return item.path ? `${this.roleHome}/${item.path}` : this.roleHome;
  }
  logout() {
    this.auth.logout().subscribe({
      next: () => this.router.navigate(["/login"]),
      error: () => {
        this.auth.clearSession();
        this.router.navigate(["/login"]);
      }
    });
  }
  static {
    this.\u0275fac = function MainLayoutComponent_Factory(t) {
      return new (t || _MainLayoutComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MainLayoutComponent, selectors: [["app-main-layout"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 40, vars: 10, consts: [[1, "d-flex", "app-shell"], [1, "sidebar"], [1, "brand"], [1, "sidebar-role"], [1, "bi", "bi-person-badge"], [1, "sidebar-nav"], ["routerLinkActive", "active", 3, "routerLink", "routerLinkActiveOptions", 4, "ngFor", "ngForOf"], [1, "sidebar-footer"], [1, "sidebar-footer-text"], [1, "bi", "bi-shield-check"], [1, "flex-grow-1", "d-flex", "flex-column", "main-area"], [1, "topbar"], [1, "topbar-left"], [1, "page-title"], [1, "welcome-greeting"], [1, "welcome-name"], [1, "topbar-right"], [1, "user-chip"], [1, "user-avatar"], [1, "user-meta"], [1, "user-name"], [1, "user-role"], ["title", "Logout", 1, "btn", "btn-logout", 3, "click"], [1, "bi", "bi-box-arrow-right"], [1, "d-none", "d-md-inline"], [1, "page-content", "flex-grow-1", "fade-in"], ["routerLinkActive", "active", 3, "routerLink", "routerLinkActiveOptions"]], template: function MainLayoutComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "nav", 1)(2, "div", 2);
        \u0275\u0275text(3, " AgriTrack ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 3);
        \u0275\u0275element(5, "i", 4);
        \u0275\u0275elementStart(6, "span");
        \u0275\u0275text(7);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "div", 5);
        \u0275\u0275template(9, MainLayoutComponent_a_9_Template, 4, 8, "a", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "div", 7)(11, "div", 8);
        \u0275\u0275element(12, "i", 9);
        \u0275\u0275elementStart(13, "span");
        \u0275\u0275text(14, "Secure Logistics");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(15, "div", 10)(16, "div", 11)(17, "div", 12)(18, "div", 13)(19, "span", 14);
        \u0275\u0275text(20, "Welcome back,");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "span", 15);
        \u0275\u0275text(22);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(23, "div", 16);
        \u0275\u0275element(24, "app-notification-bell");
        \u0275\u0275elementStart(25, "div", 17)(26, "div", 18);
        \u0275\u0275text(27);
        \u0275\u0275pipe(28, "slice");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "div", 19)(30, "span", 20);
        \u0275\u0275text(31);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(32, "span", 21);
        \u0275\u0275text(33);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(34, "button", 22);
        \u0275\u0275listener("click", function MainLayoutComponent_Template_button_click_34_listener() {
          return ctx.logout();
        });
        \u0275\u0275element(35, "i", 23);
        \u0275\u0275elementStart(36, "span", 24);
        \u0275\u0275text(37, "Logout");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(38, "div", 25);
        \u0275\u0275element(39, "router-outlet");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1("", ctx.user == null ? null : ctx.user.role, " DASHBOARD");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.navItems);
        \u0275\u0275advance(13);
        \u0275\u0275textInterpolate(ctx.user == null ? null : ctx.user.name);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind3(28, 6, (ctx.user == null ? null : ctx.user.name) || "U", 0, 1), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.user == null ? null : ctx.user.name);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.user == null ? null : ctx.user.role);
      }
    }, dependencies: [CommonModule, NgForOf, SlicePipe, RouterOutlet, RouterLink, RouterLinkActive, NotificationBellComponent], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MainLayoutComponent, { className: "MainLayoutComponent", filePath: "src\\app\\layouts\\main-layout\\main-layout.component.ts", lineNumber: 15 });
})();
export {
  MainLayoutComponent
};
//# sourceMappingURL=chunk-L3D53KIJ.js.map
