import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FarmerService } from '../../../core/services/farmer.service';
import { AuthService } from '../../../core/services/auth.service';
import { FarmerResponse } from '../../../core/models/farmer.model';

@Component({
  selector: 'app-farmer-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './farmer-profile.component.html'
})
export class FarmerProfileComponent implements OnInit {
  private fb = inject(FormBuilder);
  private farmerService = inject(FarmerService);
  private auth = inject(AuthService);

  user = this.auth.currentUser();
  loading = false;
  saving = false;
  error = '';
  success = '';
  profile: FarmerResponse | null = null;

  form = this.fb.group({
    name: ['', Validators.required],
    contactInfo: ['', Validators.required],
    farmLocation: ['', Validators.required]
  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.error = '';
    this.farmerService.me().subscribe({
      next: (p) => {
        this.profile = p;
        this.form.patchValue({ name: p.name, contactInfo: p.contactInfo, farmLocation: p.farmLocation });
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        if (err?.status === 404) {
          // No profile yet — pre-fill from auth user.
          // IMPORTANT: backend links farmer profile to user account via the `contactInfo` field
          // (it looks up the current farmer by contactInfo == JWT email), so contactInfo MUST be the user's email.
          this.profile = null;
          this.form.patchValue({
            name: this.user?.name ?? '',
            contactInfo: this.user?.email ?? ''
          });
        } else {
          this.error = err?.error?.message || 'Failed to load profile';
        }
      }
    });
  }

  save(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.saving = true; this.error = ''; this.success = '';
    const body = this.form.value as { name: string; contactInfo: string; farmLocation: string };

    const obs = this.profile
      ? this.farmerService.update(this.profile.farmerId, body)
      : this.farmerService.register(body);

    obs.subscribe({
      next: (p) => {
        this.saving = false;
        this.profile = p;
        this.success = this.profile ? 'Profile updated' : 'Profile created';
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.message || 'Save failed';
      }
    });
  }
}
