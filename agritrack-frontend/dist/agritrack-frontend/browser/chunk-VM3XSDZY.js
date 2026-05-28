import {
  environment
} from "./chunk-UNDL5YA3.js";
import {
  TokenService
} from "./chunk-DZZWG5BW.js";
import {
  HttpClient,
  inject,
  map,
  tap,
  ɵɵdefineInjectable
} from "./chunk-QYBCP5YR.js";

// src/app/core/services/auth.service.ts
var AuthService = class _AuthService {
  constructor() {
    this.http = inject(HttpClient);
    this.tokenService = inject(TokenService);
    this.base = environment.apiBaseUrl + "/auth";
  }
  login(body) {
    return this.http.post(`${this.base}/login`, body).pipe(map((res) => res.data), tap((data) => this.tokenService.saveSession(data.token, {
      userId: data.userId,
      name: data.name,
      email: data.email,
      role: data.role
    })));
  }
  register(body) {
    return this.http.post(`${this.base}/register`, body).pipe(map((r) => r.data));
  }
  logout() {
    return this.http.post(`${this.base}/logout`, {}).pipe(map(() => void 0), tap(() => this.tokenService.clear()));
  }
  forgotPassword(body) {
    return this.http.post(`${this.base}/forgot-password`, body).pipe(map(() => void 0));
  }
  resetPassword(body) {
    return this.http.post(`${this.base}/reset-password`, body).pipe(map(() => void 0));
  }
  me() {
    return this.http.get(`${this.base}/me`).pipe(map((r) => r.data));
  }
  updateUser(id, body) {
    return this.http.put(`${this.base}/users/${id}/update`, body).pipe(map((r) => r.data));
  }
  listUsers() {
    return this.http.get(`${this.base}/users/list`).pipe(map((r) => r.data));
  }
  getUser(id) {
    return this.http.get(`${this.base}/users/${id}`).pipe(map((r) => r.data));
  }
  updateRole(id, body) {
    return this.http.put(`${this.base}/users/${id}/role`, body).pipe(map((r) => r.data));
  }
  auditLogs() {
    return this.http.get(`${this.base}/audit-logs`).pipe(map((r) => r.data));
  }
  // Convenience getters delegating to TokenService
  isLoggedIn() {
    return this.tokenService.isLoggedIn();
  }
  currentUser() {
    return this.tokenService.getUser();
  }
  currentRole() {
    return this.tokenService.getRole();
  }
  clearSession() {
    this.tokenService.clear();
  }
  static {
    this.\u0275fac = function AuthService_Factory(t) {
      return new (t || _AuthService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
  }
};

export {
  AuthService
};
//# sourceMappingURL=chunk-VM3XSDZY.js.map
