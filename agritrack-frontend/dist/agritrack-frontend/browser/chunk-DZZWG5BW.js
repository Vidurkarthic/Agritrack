import {
  ɵɵdefineInjectable
} from "./chunk-QYBCP5YR.js";

// src/app/core/services/token.service.ts
var TOKEN_KEY = "agritrack_token";
var USER_KEY = "agritrack_user";
var TokenService = class _TokenService {
  saveSession(token, user) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  }
  getUser() {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  }
  getRole() {
    return this.getUser()?.role ?? null;
  }
  isLoggedIn() {
    return !!this.getToken();
  }
  clear() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
  static {
    this.\u0275fac = function TokenService_Factory(t) {
      return new (t || _TokenService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TokenService, factory: _TokenService.\u0275fac, providedIn: "root" });
  }
};

export {
  TokenService
};
//# sourceMappingURL=chunk-DZZWG5BW.js.map
