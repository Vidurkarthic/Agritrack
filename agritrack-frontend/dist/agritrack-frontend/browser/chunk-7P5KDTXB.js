import {
  ActivatedRoute
} from "./chunk-EZ2KDHHB.js";
import {
  AuthService
} from "./chunk-VM3XSDZY.js";
import "./chunk-UNDL5YA3.js";
import "./chunk-DZZWG5BW.js";
import {
  CommonModule,
  inject,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-QYBCP5YR.js";

// src/app/layouts/main-layout/placeholder.component.ts
var PlaceholderComponent = class _PlaceholderComponent {
  constructor() {
    this.route = inject(ActivatedRoute);
    this.user = inject(AuthService).currentUser();
    this.title = this.route.snapshot.data["title"] ?? "Page";
  }
  static {
    this.\u0275fac = function PlaceholderComponent_Factory(t) {
      return new (t || _PlaceholderComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PlaceholderComponent, selectors: [["app-placeholder"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 20, vars: 4, consts: [[1, "mb-3", "d-flex", "justify-content-between", "align-items-center"], [1, "page-title", "mb-0"], [1, "badge", "bg-secondary"], [1, "card", "shadow-sm"], [1, "card-body"], [1, "card-title"], [1, "bi", "bi-tools", "text-warning"], [1, "card-text", "text-muted"], [1, "card-text", "small", "text-muted", "mb-0"]], template: function PlaceholderComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "span", 2);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 3)(6, "div", 4)(7, "h5", 5);
        \u0275\u0275element(8, "i", 6);
        \u0275\u0275text(9, " Coming soon ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "p", 7);
        \u0275\u0275text(11, " The ");
        \u0275\u0275elementStart(12, "strong");
        \u0275\u0275text(13);
        \u0275\u0275elementEnd();
        \u0275\u0275text(14, " page will be wired to the backend in an upcoming phase. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "p", 8);
        \u0275\u0275text(16, " Signed in as ");
        \u0275\u0275elementStart(17, "strong");
        \u0275\u0275text(18);
        \u0275\u0275elementEnd();
        \u0275\u0275text(19, " \u2014 you can navigate the sidebar to confirm role-based menus are correct, then log out from the top right. ");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.title);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.user == null ? null : ctx.user.role);
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate(ctx.title);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.user == null ? null : ctx.user.name);
      }
    }, dependencies: [CommonModule], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PlaceholderComponent, { className: "PlaceholderComponent", filePath: "src\\app\\layouts\\main-layout\\placeholder.component.ts", lineNumber: 31 });
})();
export {
  PlaceholderComponent
};
//# sourceMappingURL=chunk-7P5KDTXB.js.map
