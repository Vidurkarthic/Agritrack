import {
  Subject,
  ɵɵdefineInjectable
} from "./chunk-QYBCP5YR.js";

// src/app/core/services/notification-signal.service.ts
var NotificationSignalService = class _NotificationSignalService {
  constructor() {
    this.subject = new Subject();
    this.refresh$ = this.subject.asObservable();
  }
  /** Tell every subscriber (currently the bell) to re-fetch notifications now. */
  refresh() {
    this.subject.next();
  }
  static {
    this.\u0275fac = function NotificationSignalService_Factory(t) {
      return new (t || _NotificationSignalService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _NotificationSignalService, factory: _NotificationSignalService.\u0275fac, providedIn: "root" });
  }
};

export {
  NotificationSignalService
};
//# sourceMappingURL=chunk-FCKGAL6L.js.map
