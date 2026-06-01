import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-vh-100 d-flex align-items-center justify-content-center"
         style="background: linear-gradient(135deg, #0b3d52, #1a7fa0);">

      <div class="card border-0 shadow-lg" style="width: 100%; max-width: 420px; border-radius: 16px;">
        <div class="card-body p-5">

          <!-- Logo -->
          <div class="text-center mb-4">
            <div class="d-inline-flex align-items-center justify-content-center
                        rounded-circle mb-3"
                 style="width:56px;height:56px;
                        background:linear-gradient(135deg,#1a7fa0,#5bc8e8);">
              <span style="font-size:1.4rem">🏖</span>
            </div>
            <h4 class="fw-bold mb-0" style="color:#0b3d52">Ben Salah Services</h4>
            <p class="text-muted small">Espace administration</p>
          </div>

          <!-- Erreur -->
          <div *ngIf="error" class="alert alert-danger py-2 small">
            {{ error }}
          </div>

          <!-- Form -->
          <div class="mb-3">
            <label class="form-label small fw-semibold">Email</label>
            <input type="email" class="form-control"
                   [(ngModel)]="email"
                   placeholder="admin@bensalahimmo.tn"
                   [class.is-invalid]="submitted && !email">
          </div>

          <div class="mb-4">
            <label class="form-label small fw-semibold">Mot de passe</label>
            <input type="password" class="form-control"
                   [(ngModel)]="password"
                   placeholder="••••••••"
                   (keyup.enter)="login()"
                   [class.is-invalid]="submitted && !password">
          </div>

          <button class="btn w-100 text-white fw-bold py-2"
                  style="background:linear-gradient(135deg,#1a7fa0,#0b3d52);
                         border-radius:8px;"
                  (click)="login()"
                  [disabled]="loading">
            <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
            {{ loading ? 'Connexion...' : 'Se connecter' }}
          </button>

        </div>
      </div>
    </div>
  `
})
export class Login {
  email = '';
  password = '';
  error = '';
  loading = false;
  submitted = false;

  constructor(private auth: AuthService, private router: Router) {}

  login(): void {
    this.submitted = true;
    if (!this.email || !this.password) return;

    this.loading = true;
    this.error = '';

    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: () => this.router.navigate(['/admin/dashboard']),
      error: () => {
        this.error = 'Email ou mot de passe incorrect.';
        this.loading = false;
      }
    });
  }
}