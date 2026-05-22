import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DeliveryService } from '../../../core/services/delivery.service';
import { AuthService } from '../../../core/services/auth.service';
import { TripLogResponse } from '../../../core/models/delivery.model';

@Component({
  selector: 'app-trips',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './trips.component.html'
})
export class TripsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private delivery = inject(DeliveryService);
  private auth = inject(AuthService);

  user = this.auth.currentUser();
  trips: TripLogResponse[] = [];
  loading = false; saving = false; error = ''; success = '';
  showCreate = false;

  createForm = this.fb.group({
    routeId: [0, [Validators.required, Validators.min(1)]],
    departedAt: ['', Validators.required],
    arrivedAt: ['', Validators.required],
    distanceKm: [0, [Validators.required, Validators.min(0)]],
    notes: ['']
  });

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.delivery.listTrips().subscribe({
      next: (list) => {
        const all = list || [];
        // Show only trips logged by the current driver
        this.trips = this.user
          ? all.filter(t => t.driverId === this.user!.userId)
          : all;
        this.loading = false;
      },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load trips'; }
    });
  }

  openCreate(): void {
    this.showCreate = true;
    this.error = ''; this.success = '';
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const nowLocal = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
    this.createForm.reset({ routeId: 0, departedAt: nowLocal, arrivedAt: nowLocal, distanceKm: 0, notes: '' });
  }

  submitCreate(): void {
    if (!this.user) return;
    if (this.createForm.invalid) { this.createForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.createForm.value;
    this.delivery.logTrip({
      routeId: Number(v.routeId),
      driverId: this.user.userId,
      // Backend stores LocalDateTime (no TZ). Send raw datetime-local string to avoid UTC shift.
      departedAt: this.toLdt(v.departedAt!),
      arrivedAt: this.toLdt(v.arrivedAt!),
      distanceKm: Number(v.distanceKm),
      notes: v.notes || ''
    }).subscribe({
      next: () => { this.saving = false; this.showCreate = false; this.success = 'Trip logged'; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Log failed'; }
    });
  }

  cancel(): void { this.showCreate = false; this.error = ''; this.success = ''; }

  // Append ":00" to a "yyyy-MM-ddTHH:mm" string from datetime-local so Spring's LocalDateTime parser is happy.
  toLdt(s: string): string { return s && s.length === 16 ? `${s}:00` : (s || ''); }

  get totalDistance(): number {
    return this.trips.reduce((s, t) => s + (Number(t.distanceKm) || 0), 0);
  }
}
