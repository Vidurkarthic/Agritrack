import {
  environment
} from "./chunk-UNDL5YA3.js";
import {
  HttpClient,
  inject,
  map,
  ɵɵdefineInjectable
} from "./chunk-QYBCP5YR.js";

// src/app/core/services/delivery.service.ts
var DeliveryService = class _DeliveryService {
  constructor() {
    this.http = inject(HttpClient);
    this.base = environment.apiBaseUrl + "/delivery";
  }
  // Manifests
  createManifest(body) {
    return this.http.post(`${this.base}/manifests/create`, body).pipe(map((r) => r.data));
  }
  getManifest(id) {
    return this.http.get(`${this.base}/manifests/${id}`).pipe(map((r) => r.data));
  }
  listManifests() {
    return this.http.get(`${this.base}/manifests/list`).pipe(map((r) => r.data));
  }
  updateManifestStatus(id, body) {
    return this.http.put(`${this.base}/manifests/${id}/status`, body).pipe(map((r) => r.data));
  }
  confirmDelivery(id, body) {
    return this.http.put(`${this.base}/manifests/${id}/confirm`, body).pipe(map((r) => r.data));
  }
  // POR
  createProofOfReceipt(manifestId, body) {
    return this.http.post(`${this.base}/manifests/${manifestId}/proof-of-receipt`, body).pipe(map((r) => r.data));
  }
  getProofOfReceipt(id) {
    return this.http.get(`${this.base}/proof-of-receipt/${id}`).pipe(map((r) => r.data));
  }
  // Trips
  logTrip(body) {
    return this.http.post(`${this.base}/trips/log`, body).pipe(map((r) => r.data));
  }
  listTrips() {
    return this.http.get(`${this.base}/trips/list`).pipe(map((r) => r.data));
  }
  static {
    this.\u0275fac = function DeliveryService_Factory(t) {
      return new (t || _DeliveryService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DeliveryService, factory: _DeliveryService.\u0275fac, providedIn: "root" });
  }
};

export {
  DeliveryService
};
//# sourceMappingURL=chunk-DX3BKLT6.js.map
