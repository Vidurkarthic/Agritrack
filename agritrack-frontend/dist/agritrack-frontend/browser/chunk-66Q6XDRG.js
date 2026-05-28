import {
  environment
} from "./chunk-UNDL5YA3.js";
import {
  HttpClient,
  inject,
  map,
  ɵɵdefineInjectable
} from "./chunk-QYBCP5YR.js";

// src/app/core/services/inspection.service.ts
var InspectionService = class _InspectionService {
  constructor() {
    this.http = inject(HttpClient);
    this.base = environment.apiBaseUrl;
  }
  // Inspections
  createInspection(body) {
    return this.http.post(`${this.base}/inspections/create`, body).pipe(map((r) => r.data));
  }
  getInspection(id) {
    return this.http.get(`${this.base}/inspections/${id}`).pipe(map((r) => r.data));
  }
  listInspections() {
    return this.http.get(`${this.base}/inspections/list`).pipe(map((r) => r.data));
  }
  // Spoilage
  createSpoilage(body) {
    return this.http.post(`${this.base}/spoilage/create`, body).pipe(map((r) => r.data));
  }
  listSpoilage() {
    return this.http.get(`${this.base}/spoilage/list`).pipe(map((r) => r.data));
  }
  // Compliance Certificates
  createCertificate(body) {
    return this.http.post(`${this.base}/compliance/certificates/create`, body).pipe(map((r) => r.data));
  }
  listCertificates() {
    return this.http.get(`${this.base}/compliance/certificates/list`).pipe(map((r) => r.data));
  }
  getCertificate(id) {
    return this.http.get(`${this.base}/compliance/certificates/${id}`).pipe(map((r) => r.data));
  }
  static {
    this.\u0275fac = function InspectionService_Factory(t) {
      return new (t || _InspectionService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _InspectionService, factory: _InspectionService.\u0275fac, providedIn: "root" });
  }
};

export {
  InspectionService
};
//# sourceMappingURL=chunk-66Q6XDRG.js.map
