import {
  environment
} from "./chunk-UNDL5YA3.js";
import {
  HttpClient,
  inject,
  map,
  ɵɵdefineInjectable
} from "./chunk-QYBCP5YR.js";

// src/app/core/services/warehouse.service.ts
var WarehouseService = class _WarehouseService {
  constructor() {
    this.http = inject(HttpClient);
    this.base = environment.apiBaseUrl + "/warehouses";
  }
  // Warehouses
  create(body) {
    return this.http.post(`${this.base}/create`, body).pipe(map((r) => r.data));
  }
  update(id, body) {
    return this.http.put(`${this.base}/${id}/update`, body).pipe(map((r) => r.data));
  }
  list() {
    return this.http.get(`${this.base}/list`).pipe(map((r) => r.data));
  }
  get(id) {
    return this.http.get(`${this.base}/${id}`).pipe(map((r) => r.data));
  }
  // Slots
  createSlot(warehouseId, body) {
    return this.http.post(`${this.base}/${warehouseId}/slots/create`, body).pipe(map((r) => r.data));
  }
  updateSlot(slotId, body) {
    return this.http.put(`${this.base}/slots/${slotId}/update`, body).pipe(map((r) => r.data));
  }
  listSlots(warehouseId) {
    return this.http.get(`${this.base}/${warehouseId}/slots/list`).pipe(map((r) => r.data));
  }
  assignSlot(slotId, body) {
    return this.http.put(`${this.base}/slots/${slotId}/assign`, body).pipe(map((r) => r.data));
  }
  // Condition logs
  logCondition(slotId, body) {
    return this.http.post(`${this.base}/slots/${slotId}/conditions/log`, body).pipe(map((r) => r.data));
  }
  listConditions(slotId) {
    return this.http.get(`${this.base}/slots/${slotId}/conditions/list`).pipe(map((r) => r.data));
  }
  // Stock movements
  createMovement(warehouseId, body) {
    return this.http.post(`${this.base}/${warehouseId}/stock-movements/create`, body).pipe(map((r) => r.data));
  }
  listMovements(warehouseId) {
    return this.http.get(`${this.base}/${warehouseId}/stock-movements/list`).pipe(map((r) => r.data));
  }
  static {
    this.\u0275fac = function WarehouseService_Factory(t) {
      return new (t || _WarehouseService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _WarehouseService, factory: _WarehouseService.\u0275fac, providedIn: "root" });
  }
};

export {
  WarehouseService
};
//# sourceMappingURL=chunk-S4QLPCE4.js.map
