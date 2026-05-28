import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { tap } from 'rxjs';
import { NotificationSignalService } from '../services/notification-signal.service';

/**
 * Fires a notification-bell refresh signal after every successful mutation
 * (POST / PUT / DELETE / PATCH) so newly-created backend notifications
 * appear in the UI within ~1 second instead of waiting for the 8s poll.
 *
 * GET requests are ignored. The notifications/* endpoints are also ignored
 * to avoid an infinite refresh loop.
 */
export const notificationRefreshInterceptor: HttpInterceptorFn = (req, next) => {
  const bus = inject(NotificationSignalService);
  const isMutation = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method);
  // Skip the bell's own refresh calls so we don't loop.
  const isNotificationEndpoint = req.url.includes('/notifications');

  return next(req).pipe(
    tap((event) => {
      if (
        event instanceof HttpResponse &&
        event.status >= 200 && event.status < 300 &&
        isMutation && !isNotificationEndpoint
      ) {
        bus.refresh();
      }
    })
  );
};
