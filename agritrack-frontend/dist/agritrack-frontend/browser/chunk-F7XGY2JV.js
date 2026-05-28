import {
  environment
} from "./chunk-UNDL5YA3.js";
import {
  HttpClient,
  inject,
  map,
  ɵɵdefineInjectable
} from "./chunk-QYBCP5YR.js";

// src/app/core/services/farmer.service.ts
var FarmerService = class _FarmerService {
  constructor() {
    this.http = inject(HttpClient);
    this.base = environment.apiBaseUrl + "/farmers";
  }
  register(body) {
    return this.http.post(`${this.base}/register`, body).pipe(map((r) => r.data));
  }
  me() {
    return this.http.get(`${this.base}/me`).pipe(map((r) => r.data));
  }
  update(id, body) {
    return this.http.put(`${this.base}/${id}/update`, body).pipe(map((r) => r.data));
  }
  payments(id) {
    return this.http.get(`${this.base}/${id}/payments`).pipe(map((r) => r.data));
  }
  static {
    this.\u0275fac = function FarmerService_Factory(t) {
      return new (t || _FarmerService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _FarmerService, factory: _FarmerService.\u0275fac, providedIn: "root" });
  }
};

export {
  FarmerService
};
//# sourceMappingURL=chunk-F7XGY2JV.js.map
