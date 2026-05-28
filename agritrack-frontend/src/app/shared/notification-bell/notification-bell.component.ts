// import { Component, HostListener, OnDestroy, OnInit, inject } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { RouterLink } from '@angular/router';
// import { Subscription, interval, merge, startWith } from 'rxjs';
// import { NotificationService } from '../../core/services/notification.service';
// import { NotificationSignalService } from '../../core/services/notification-signal.service';
// import { AuthService } from '../../core/services/auth.service';
// import { NotificationResponse } from '../../core/models/notification.model';

// @Component({
//   selector: 'app-notification-bell',
//   standalone: true,
//   imports: [CommonModule, RouterLink],
//   template: `
//     <div class="position-relative" (click)="$event.stopPropagation()">
//       <button class="btn btn-sm btn-outline-secondary position-relative"
//               (click)="togglePanel()"
//               [attr.aria-expanded]="open"
//               title="Notifications">
//         <i class="bi bi-bell-fill"></i>
//         <span *ngIf="unreadCount > 0"
//               class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
//               style="font-size: 0.65rem;">
//           {{ unreadCount > 99 ? '99+' : unreadCount }}
//         </span>
//       </button>

//       <div *ngIf="open"
//            class="card shadow position-absolute end-0 mt-2"
//            style="width: 360px; z-index: 1000;">
//         <div class="card-header d-flex justify-content-between align-items-center py-2">
//           <strong><i class="bi bi-bell"></i> Notifications</strong>
//           <span class="small text-muted">{{ unreadCount }} unread</span>
//         </div>

//         <div class="list-group list-group-flush" style="max-height: 360px; overflow-y: auto;">
//           <div *ngIf="loading && notifications.length === 0" class="text-center py-3 text-muted small">
//             Loading...
//           </div>
//           <div *ngIf="!loading && notifications.length === 0" class="text-center py-3 text-muted small">
//             <i class="bi bi-inbox"></i> No notifications yet
//           </div>

//           <button *ngFor="let n of recent"
//                   class="list-group-item list-group-item-action text-start"
//                   [class.fw-semibold]="isUnread(n)"
//                   (click)="markRead(n)">
//             <div class="d-flex justify-content-between align-items-start">
//               <span class="badge me-2" [ngClass]="categoryBadge(n.category)">{{ n.category }}</span>
//               <span class="small text-muted">{{ relativeTime(n.createdAt) }}</span>
//             </div>
//             <div class="small mt-1">{{ n.message }}</div>
//           </button>
//         </div>

//         <div class="card-footer text-center py-2">
//           <a routerLink="notifications" class="small" (click)="open=false">View all</a>
//         </div>
//       </div>
//     </div>
//   `
// })
// export class NotificationBellComponent implements OnInit, OnDestroy {
//   private notif = inject(NotificationService);
//   private bus = inject(NotificationSignalService);
//   private auth = inject(AuthService);

//   user = this.auth.currentUser();
//   notifications: NotificationResponse[] = [];
//   open = false;
//   loading = false;
//   private sub?: Subscription;

//   get unreadCount(): number {
//     return this.notifications.filter(n => this.isUnread(n)).length;
//   }

//   get recent(): NotificationResponse[] {
//     return [...this.notifications]
//       .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
//       .slice(0, 8);
//   }

//   ngOnInit(): void {
//     // Poll every 8s and also refresh whenever any component emits a signal.
//     this.sub = merge(
//       interval(8000),
//       this.bus.refresh$
//     ).pipe(startWith(0)).subscribe(() => this.load());
//   }

//   ngOnDestroy(): void {
//     this.sub?.unsubscribe();
//   }

//   load(): void {
//     this.loading = true;
//     this.notif.listNotifications().subscribe({
//       next: (list) => {
//         const all = list || [];
//         this.notifications = this.user
//           ? all.filter(n => n.userId === this.user!.userId)
//           : all;
//         this.loading = false;
//       },
//       error: () => { this.loading = false; }
//     });
//   }

//   togglePanel(): void { this.open = !this.open; }

//   isUnread(n: NotificationResponse): boolean {
//     return (n.status || '').toUpperCase() !== 'READ';
//   }

//   markRead(n: NotificationResponse): void {
//     if (!this.isUnread(n)) return;
//     this.notif.markRead(n.notificationId).subscribe({
//       next: () => { n.status = 'READ'; }
//     });
//   }

//   categoryBadge(c: string): string {
//     switch ((c || '').toUpperCase()) {
//       case 'CONSIGNMENT': return 'bg-success';
//       case 'WAREHOUSE': return 'bg-info text-dark';
//       case 'TRANSPORT': return 'bg-primary';
//       case 'DELIVERY': return 'bg-warning text-dark';
//       default: return 'bg-secondary';
//     }
//   }

//   /** Pretty time-ago like "2m ago" / "1h ago" / "3d ago". */
//   relativeTime(iso: string): string {
//     if (!iso) return '';
//     const diff = (Date.now() - new Date(iso).getTime()) / 1000;
//     if (diff < 60) return Math.max(1, Math.floor(diff)) + 's ago';
//     if (diff < 3600) return Math.floor(diff / 60) + 'm ago';
//     if (diff < 86400) return Math.floor(diff / 3600) + 'h ago';
//     return Math.floor(diff / 86400) + 'd ago';
//   }

//   // close the panel when clicking outside
//   @HostListener('document:click') onDocClick(): void { this.open = false; }
// }
import { Component, HostListener, OnDestroy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subscription, interval, merge, startWith } from 'rxjs';
import { NotificationService } from '../../core/services/notification.service';
import { NotificationSignalService } from '../../core/services/notification-signal.service';
import { AuthService } from '../../core/services/auth.service';
import { NotificationResponse } from '../../core/models/notification.model';

@Component({
  selector: 'app-notification-bell',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="notif-wrapper" (click)="$event.stopPropagation()">
      <button class="notif-bell-btn"
              (click)="togglePanel()"
              [class.has-unread]="unreadCount > 0"
              [attr.aria-expanded]="open"
              title="Notifications">
        <i class="bi bi-bell-fill"></i>
        <span *ngIf="unreadCount > 0" class="notif-badge">
          {{ unreadCount > 99 ? '99+' : unreadCount }}
        </span>
      </button>

      <div *ngIf="open" class="notif-panel">
        <div class="notif-panel-header">
          <div class="notif-panel-title">
            <i class="bi bi-bell"></i>
            <span>Notifications</span>
          </div>
          <span class="notif-unread-pill" *ngIf="unreadCount > 0">{{ unreadCount }} new</span>
        </div>

        <div class="notif-panel-list">
          <div *ngIf="loading && notifications.length === 0" class="notif-empty">
            <div class="notif-spinner"></div>
            <span>Loading notifications...</span>
          </div>

          <div *ngIf="!loading && notifications.length === 0" class="notif-empty">
            <i class="bi bi-inbox"></i>
            <span>No notifications yet</span>
            <small>You're all caught up!</small>
          </div>

          <button *ngFor="let n of recent"
                  class="notif-item"
                  [class.notif-item-unread]="isUnread(n)"
                  (click)="markRead(n)">
            <div class="notif-item-top">
              <span class="notif-category" [ngClass]="categoryBadge(n.category)">
                {{ n.category }}
              </span>
              <span class="notif-time">{{ relativeTime(n.createdAt) }}</span>
            </div>
            <div class="notif-message">{{ n.message }}</div>
            <span *ngIf="isUnread(n)" class="notif-dot"></span>
          </button>
        </div>

        <div class="notif-panel-footer">
          <a routerLink="notifications" (click)="open=false">
            <i class="bi bi-list-ul"></i> View all notifications
          </a>
        </div>
      </div>
    </div>
  `
})
export class NotificationBellComponent implements OnInit, OnDestroy {
  private notif = inject(NotificationService);
  private bus = inject(NotificationSignalService);
  private auth = inject(AuthService);

  user = this.auth.currentUser();
  notifications: NotificationResponse[] = [];
  open = false;
  loading = false;
  private sub?: Subscription;

  get unreadCount(): number {
    return this.notifications.filter(n => this.isUnread(n)).length;
  }

  get recent(): NotificationResponse[] {
    return [...this.notifications]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 8);
  }

  ngOnInit(): void {
    this.sub = merge(
      interval(8000),
      this.bus.refresh$
    ).pipe(startWith(0)).subscribe(() => this.load());
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  load(): void {
    this.loading = true;
    this.notif.listNotifications().subscribe({
      next: (list) => {
        const all = list || [];
        this.notifications = this.user
          ? all.filter(n => n.userId === this.user!.userId)
          : all;
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  togglePanel(): void { this.open = !this.open; }

  isUnread(n: NotificationResponse): boolean {
    return (n.status || '').toUpperCase() !== 'READ';
  }

  markRead(n: NotificationResponse): void {
    if (!this.isUnread(n)) return;
    this.notif.markRead(n.notificationId).subscribe({
      next: () => { n.status = 'READ'; }
    });
  }

  categoryBadge(c: string): string {
    switch ((c || '').toUpperCase()) {
      case 'CONSIGNMENT': return 'cat-consignment';
      case 'WAREHOUSE': return 'cat-warehouse';
      case 'TRANSPORT': return 'cat-transport';
      case 'DELIVERY': return 'cat-delivery';
      default: return 'cat-default';
    }
  }

  relativeTime(iso: string): string {
    if (!iso) return '';
    const diff = (Date.now() - new Date(iso).getTime()) / 1000;
    if (diff < 60) return Math.max(1, Math.floor(diff)) + 's ago';
    if (diff < 3600) return Math.floor(diff / 60) + 'm ago';
    if (diff < 86400) return Math.floor(diff / 3600) + 'h ago';
    return Math.floor(diff / 86400) + 'd ago';
  }

  @HostListener('document:click') onDocClick(): void { this.open = false; }
}