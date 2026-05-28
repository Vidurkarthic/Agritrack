import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ConsignmentService } from '../../../core/services/consignment.service';
import { ConsignmentResponse } from '../../../core/models/consignment.model';

/**
 * Dispatcher's read-only view of consignments.
 * The backend endpoints GET /consignments/list and GET /consignments/{id}
 * already allow the DISPATCHER role, so no backend change is required.
 */
@Component({
  selector: 'app-dispatcher-consignments',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './consignments.component.html'
})
export class DispatcherConsignmentsComponent implements OnInit {
  private consignmentService = inject(ConsignmentService);

  consignments: ConsignmentResponse[] = [];
  selected: ConsignmentResponse | null = null;

  loading = false;
  loadingDetail = false;
  error = '';

  // Filters
  statusFilter: string = 'ALL';
  searchTerm: string = '';

  readonly statuses: string[] = [
    'ALL', 'REGISTERED', 'RECEIVED', 'IN_STORAGE',
    'IN_TRANSIT', 'DELIVERED', 'SPOILED', 'CLOSED'
  ];

  ngOnInit(): void {
    this.loadList();
  }

  loadList(): void {
    this.loading = true;
    this.error = '';
    this.consignmentService.list().subscribe({
      next: (list) => {
        this.consignments = (list || []).slice().sort((a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || 'Failed to load consignments';
        this.loading = false;
      }
    });
  }

  get filtered(): ConsignmentResponse[] {
    let list = this.consignments;
    if (this.statusFilter !== 'ALL') {
      list = list.filter(c => (c.status || '').toString().toUpperCase() === this.statusFilter);
    }
    const q = this.searchTerm.trim().toLowerCase();
    if (q) {
      list = list.filter(c =>
        String(c.consignmentId).includes(q) ||
        (c.farmerName || '').toLowerCase().includes(q) ||
        (c.produceType || '').toLowerCase().includes(q)
      );
    }
    return list;
  }

  get readyToDispatchCount(): number {
    return this.consignments
      .filter(c => (c.status || '').toString().toUpperCase() === 'IN_STORAGE').length;
  }

  get inTransitCount(): number {
    return this.consignments
      .filter(c => (c.status || '').toString().toUpperCase() === 'IN_TRANSIT').length;
  }

  openDetail(c: ConsignmentResponse): void {
    this.selected = c;
    this.loadingDetail = true;
    // Re-fetch latest from the server in case the status changed since the list was loaded.
    this.consignmentService.get(c.consignmentId).subscribe({
      next: (fresh) => { this.selected = fresh; this.loadingDetail = false; },
      error: () => { this.loadingDetail = false; }
    });
  }

  closeDetail(): void {
    this.selected = null;
  }

  badge(status: string | undefined): string {
    switch ((status || '').toString().toUpperCase()) {
      case 'REGISTERED': return 'bg-secondary';
      case 'RECEIVED':   return 'bg-info text-dark';
      case 'IN_STORAGE': return 'bg-primary';
      case 'IN_TRANSIT': return 'bg-warning text-dark';
      case 'DELIVERED':  return 'bg-success';
      case 'SPOILED':    return 'bg-danger';
      case 'CLOSED':     return 'bg-dark';
      default:           return 'bg-secondary';
    }
  }

  clearFilters(): void {
    this.statusFilter = 'ALL';
    this.searchTerm = '';
  }
}
