import {
  environment
} from "./chunk-UNDL5YA3.js";
import {
  HttpClient,
  inject,
  map,
  ɵɵdefineInjectable
} from "./chunk-QYBCP5YR.js";

// src/app/core/services/notification.service.ts
var NotificationService = class _NotificationService {
  constructor() {
    this.http = inject(HttpClient);
    this.base = environment.apiBaseUrl;
  }
  // Notifications
  createNotification(body) {
    return this.http.post(`${this.base}/notifications/create`, body).pipe(map((r) => r.data));
  }
  listNotifications() {
    return this.http.get(`${this.base}/notifications/list`).pipe(map((r) => r.data));
  }
  getNotification(id) {
    return this.http.get(`${this.base}/notifications/${id}`).pipe(map((r) => r.data));
  }
  markRead(id) {
    return this.http.put(`${this.base}/notifications/${id}/mark-read`, {}).pipe(map((r) => r.data));
  }
  // Tasks
  createTask(body) {
    return this.http.post(`${this.base}/tasks/create`, body).pipe(map((r) => r.data));
  }
  listTasks() {
    return this.http.get(`${this.base}/tasks/list`).pipe(map((r) => r.data));
  }
  updateTaskStatus(id, body) {
    return this.http.put(`${this.base}/tasks/${id}/status`, body).pipe(map((r) => r.data));
  }
  deleteTask(id) {
    return this.http.delete(`${this.base}/tasks/${id}/delete`).pipe(map(() => void 0));
  }
  // KPIs
  createKPI(body) {
    return this.http.post(`${this.base}/kpis/create`, body).pipe(map((r) => r.data));
  }
  listKPIs() {
    return this.http.get(`${this.base}/kpis/list`).pipe(map((r) => r.data));
  }
  // Reports
  generateReport(body) {
    return this.http.post(`${this.base}/reports/generate`, body).pipe(map((r) => r.data));
  }
  listReports() {
    return this.http.get(`${this.base}/reports/list`).pipe(map((r) => r.data));
  }
  getReport(id) {
    return this.http.get(`${this.base}/reports/${id}`).pipe(map((r) => r.data));
  }
  // Audit Packages
  generateAuditPackage(body) {
    return this.http.post(`${this.base}/audit-packages/generate`, body).pipe(map((r) => r.data));
  }
  listAuditPackages() {
    return this.http.get(`${this.base}/audit-packages/list`).pipe(map((r) => r.data));
  }
  // Analytics
  spoilageRates() {
    return this.http.get(`${this.base}/analytics/spoilage-rates`).pipe(map((r) => r.data));
  }
  deliveryTimeliness() {
    return this.http.get(`${this.base}/analytics/delivery-timeliness`).pipe(map((r) => r.data));
  }
  warehouseUtilization() {
    return this.http.get(`${this.base}/analytics/warehouse-utilization`).pipe(map((r) => r.data));
  }
  coldChainCompliance() {
    return this.http.get(`${this.base}/analytics/cold-chain-compliance`).pipe(map((r) => r.data));
  }
  static {
    this.\u0275fac = function NotificationService_Factory(t) {
      return new (t || _NotificationService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _NotificationService, factory: _NotificationService.\u0275fac, providedIn: "root" });
  }
};

export {
  NotificationService
};
//# sourceMappingURL=chunk-WFUEFSJO.js.map
