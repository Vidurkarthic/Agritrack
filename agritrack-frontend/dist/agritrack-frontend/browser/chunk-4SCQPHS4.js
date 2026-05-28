import {
  environment
} from "./chunk-UNDL5YA3.js";
import {
  HttpClient,
  inject,
  map,
  ɵɵdefineInjectable
} from "./chunk-QYBCP5YR.js";

// src/app/core/services/consignment.service.ts
var ConsignmentService = class _ConsignmentService {
  constructor() {
    this.http = inject(HttpClient);
    this.base = environment.apiBaseUrl + "/consignments";
  }
  create(body) {
    return this.http.post(`${this.base}/create`, body).pipe(map((r) => r.data));
  }
  update(id, body) {
    return this.http.put(`${this.base}/${id}/update`, body).pipe(map((r) => r.data));
  }
  get(id) {
    return this.http.get(`${this.base}/${id}`).pipe(map((r) => r.data));
  }
  list() {
    return this.http.get(`${this.base}/list`).pipe(map((r) => r.data));
  }
  changeStatus(id, body) {
    return this.http.put(`${this.base}/${id}/status`, body).pipe(map((r) => r.data));
  }
  createIntakeReceipt(id, body) {
    return this.http.post(`${this.base}/${id}/intake-receipt`, body).pipe(map((r) => r.data));
  }
  getIntakeReceipt(id) {
    return this.http.get(`${this.base}/${id}/intake-receipt/download`).pipe(map((r) => r.data));
  }
  close(id, body) {
    return this.http.put(`${this.base}/${id}/close`, body).pipe(map((r) => r.data));
  }
  static {
    this.\u0275fac = function ConsignmentService_Factory(t) {
      return new (t || _ConsignmentService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ConsignmentService, factory: _ConsignmentService.\u0275fac, providedIn: "root" });
  }
};

export {
  ConsignmentService
};
//# sourceMappingURL=chunk-4SCQPHS4.js.map
