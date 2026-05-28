import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { TokenService } from '../services/token.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const tokenService = inject(TokenService);
  const router = inject(Router);
  const token = tokenService.getToken();  //comes here from token.service.ts getToken() method 
  // which retrieves the token from localStorage. If a token exists, it clones the request and adds an Authorization header with the Bearer token. If no token is found, it proceeds with the original request. The interceptor also catches any HTTP errors, and if a 401 Unauthorized error occurs, it clears the token and redirects the user to the login page.

  const authReq = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(authReq).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401) {
        tokenService.clear();
        router.navigate(['/login']);
      }
      return throwError(() => err);
    })
  );
};
