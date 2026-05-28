import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription, interval, merge, startWith } from 'rxjs';
import { NotificationService } from '../../../core/services/notification.service';
import { NotificationSignalService } from '../../../core/services/notification-signal.service';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationResponse } from '../../../core/models/notification.model';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notifications.component.html'
})
export class NotificationsComponent implements OnInit, OnDestroy {
  private notif = inject(NotificationService);
  private bus = inject(NotificationSignalService);
  private auth = inject(AuthService);

  user = this.auth.currentUser();
  notifications: NotificationResponse[] = [];
  loading = false; error = '';
  private sub?: Subscription;

  get unreadCount(): number {
    return this.notifications.filter(n => (n.status || '').toUpperCase() === 'UNREAD').length;
  }

  ngOnInit(): void {
    // Initial load + auto-refresh every 8s + immediate refresh on action signals
    this.sub = merge(this.bus.refresh$)
      .pipe(startWith(0))
      .subscribe(() => this.load());
  }

  ngOnDestroy(): void { this.sub?.unsubscribe(); }

  load(): void {
    this.loading = true; this.error = '';
    this.notif.listNotifications().subscribe({
      next: (list) => {
        const all = list || [];
        this.notifications = this.user
          ? all.filter(n => n.userId === this.user!.userId)
          : all;
        this.loading = false;
      },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load notifications'; }
    });
  }

  markRead(n: NotificationResponse): void {
    if ((n.status || '').toUpperCase() === 'READ') return;
    this.notif.markRead(n.notificationId).subscribe({
      next: () => { n.status = 'READ'; },
      error: (err) => { this.error = err?.error?.message || 'Mark-read failed'; }
    });
  }

  categoryBadge(c: string): string {
    switch ((c || '').toUpperCase()) {
      case 'CONSIGNMENT': return 'bg-success';
      case 'WAREHOUSE': return 'bg-info text-dark';
      case 'TRANSPORT': return 'bg-primary';
      case 'DELIVERY': return 'bg-warning text-dark';
      default: return 'bg-secondary';
    }
  }
}
