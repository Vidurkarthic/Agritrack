import {
  environment
} from "./chunk-UNDL5YA3.js";
import {
  HttpClient,
  inject,
  map,
  ɵɵdefineInjectable
} from "./chunk-QYBCP5YR.js";

// src/app/core/services/transport.service.ts
var TransportService = class _TransportService {
  constructor() {
    this.http = inject(HttpClient);
    this.vehiclesBase = environment.apiBaseUrl + "/vehicles";
    this.routesBase = environment.apiBaseUrl + "/routes";
  }
  // Vehicles
  createVehicle(body) {
    return this.http.post(`${this.vehiclesBase}/create`, body).pipe(map((r) => r.data));
  }
  updateVehicle(id, body) {
    return this.http.put(`${this.vehiclesBase}/${id}/update`, body).pipe(map((r) => r.data));
  }
  listVehicles() {
    return this.http.get(`${this.vehiclesBase}/list`).pipe(map((r) => r.data));
  }
  updateVehicleStatus(id, body) {
    return this.http.put(`${this.vehiclesBase}/${id}/status`, body).pipe(map((r) => r.data));
  }
  // Routes
  createRoute(body) {
    return this.http.post(`${this.routesBase}/create`, body).pipe(map((r) => r.data));
  }
  updateRoute(id, body) {
    return this.http.put(`${this.routesBase}/${id}/update`, body).pipe(map((r) => r.data));
  }
  getRoute(id) {
    return this.http.get(`${this.routesBase}/${id}`).pipe(map((r) => r.data));
  }
  listRoutes() {
    return this.http.get(`${this.routesBase}/list`).pipe(map((r) => r.data));
  }
  // Load Assignments
  createLoadAssignment(routeId, body) {
    return this.http.post(`${this.routesBase}/${routeId}/load-assignments/create`, body).pipe(map((r) => r.data));
  }
  updateLoadAssignment(id, body) {
    return this.http.put(`${this.routesBase}/load-assignments/${id}/update`, body).pipe(map((r) => r.data));
  }
  listLoadAssignmentsByRoute(routeId) {
    return this.http.get(`${this.routesBase}/${routeId}/load-assignments/list`).pipe(map((r) => r.data));
  }
  // Conflicts
  listConflicts() {
    return this.http.get(`${this.routesBase}/conflicts`).pipe(map((r) => r.data));
  }
  static {
    this.\u0275fac = function TransportService_Factory(t) {
      return new (t || _TransportService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TransportService, factory: _TransportService.\u0275fac, providedIn: "root" });
  }
};

export {
  TransportService
};
//# sourceMappingURL=chunk-WEOSATCZ.js.map
