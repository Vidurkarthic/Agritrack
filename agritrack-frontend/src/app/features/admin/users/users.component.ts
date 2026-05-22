import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { UserResponse } from '../../../core/models/auth.model';
import { ALL_ROLES, Role } from '../../../core/models/role.model';

type Mode = 'none' | 'role' | 'edit';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './users.component.html'
})
export class UsersComponent implements OnInit {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);

  users: UserResponse[] = [];
  roles = ALL_ROLES;
  loading = false; saving = false; error = ''; success = '';
  mode: Mode = 'none'; editingId: number | null = null;

  roleForm = this.fb.group({
    role: ['FARMER' as Role, Validators.required]
  });

  editForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required]
  });

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.auth.listUsers().subscribe({
      next: (list) => { this.users = list || []; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load users'; }
    });
  }

  openRole(u: UserResponse): void {
    this.mode = 'role'; this.editingId = u.userId;
    this.error = ''; this.success = '';
    this.roleForm.patchValue({ role: u.role });
  }

  submitRole(): void {
    if (this.editingId == null) return;
    this.saving = true;
    this.auth.updateRole(this.editingId, { role: this.roleForm.value.role! as Role }).subscribe({
      next: () => { this.saving = false; this.mode = 'none'; this.success = 'Role updated'; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Update failed'; }
    });
  }

  openEdit(u: UserResponse): void {
    this.mode = 'edit'; this.editingId = u.userId;
    this.error = ''; this.success = '';
    this.editForm.patchValue({ name: u.name, email: u.email, phone: u.phone });
  }

  submitEdit(): void {
    if (this.editingId == null) return;
    if (this.editForm.invalid) { this.editForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.editForm.value;
    this.auth.updateUser(this.editingId, { name: v.name!, email: v.email!, phone: v.phone! }).subscribe({
      next: () => { this.saving = false; this.mode = 'none'; this.success = 'User updated'; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Update failed'; }
    });
  }

  cancel(): void { this.mode = 'none'; this.editingId = null; this.error = ''; this.success = ''; }

  roleBadge(r: string): string {
    switch (r) {
      case 'ADMIN': return 'bg-danger';
      case 'AUDITOR': return 'bg-dark';
      case 'DISPATCHER': return 'bg-primary';
      case 'WAREHOUSE': return 'bg-info text-dark';
      case 'DRIVER': return 'bg-warning text-dark';
      case 'INSPECTOR': return 'bg-secondary';
      case 'BUYER': return 'bg-success';
      case 'FARMER': return 'bg-success';
      default: return 'bg-secondary';
    }
  }
}
