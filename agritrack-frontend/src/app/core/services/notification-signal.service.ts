import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

/**
 * Lightweight cross-component signal that any feature can emit after a successful
 * create/update/delete action. The NotificationBell subscribes to it so the bell
 * refreshes its list within ~1 second (instead of waiting for the next 8s poll).
 *
 * Usage:
 *   constructor(private bus: NotificationSignalService) {}
 *   ...
 *   .subscribe(() => { ...; this.bus.refresh(); });
 */
@Injectable({ providedIn: 'root' })
export class NotificationSignalService {
  private readonly subject = new Subject<void>();
  readonly refresh$ = this.subject.asObservable();

  /** Tell every subscriber (currently the bell) to re-fetch notifications now. */
  refresh(): void {
    this.subject.next();
  }
}
