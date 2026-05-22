import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FarmerService } from '../../../core/services/farmer.service';
import { FarmerResponse, FarmerPaymentResponse } from '../../../core/models/farmer.model';

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payments.component.html'
})
export class PaymentsComponent implements OnInit {
  private farmerService = inject(FarmerService);

  loading = false;
  error = '';
  farmer: FarmerResponse | null = null;
  payments: FarmerPaymentResponse[] = [];

  get totalPaid(): number {
    return this.payments.reduce((s, p) => s + (Number(p.amountPaid) || 0), 0);
  }

  ngOnInit(): void {
    this.loading = true;
    this.farmerService.me().subscribe({
      next: (f) => {
        this.farmer = f;
        this.farmerService.payments(f.farmerId).subscribe({
          next: (p) => { this.payments = p || []; this.loading = false; },
          error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load payments'; }
        });
      },
      error: (err) => {
        this.loading = false;
        if (err?.status === 404) {
          this.error = 'No farmer profile yet. Please complete your profile first.';
        } else {
          this.error = err?.error?.message || 'Failed to load farmer profile';
        }
      }
    });
  }

  paymentBadge(s: string): string {
    switch ((s || '').toUpperCase()) {
      case 'PAID': return 'bg-success';
      case 'PENDING': return 'bg-warning text-dark';
      case 'FAILED': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }

  consignmentBadge(s: string): string {
    switch ((s || '').toUpperCase()) {
      case 'DELIVERED': return 'bg-success';
      case 'IN_TRANSIT': return 'bg-info text-dark';
      case 'AT_WAREHOUSE': return 'bg-primary';
      case 'SPOILED': return 'bg-danger';
      case 'CLOSED': return 'bg-dark';
      default: return 'bg-secondary';
    }
  }
}
