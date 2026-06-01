import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AdminService } from '../../../core/services/admin.service';
import { NotificationService } from '../../../core/services/notification.service';
import { DashboardStats, Notification } from '../../../core/models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div>
      <!-- Stats -->
      <div class="row g-3 mb-4">
        <div class="col-6 col-md-3" *ngFor="let s of statCards">
          <div class="card border-0 h-100"
               style="border-radius:12px;box-shadow:0 2px 12px rgba(12,31,40,.08);">
            <div class="card-body p-3">
              <div class="d-flex align-items-center justify-content-between mb-2">
                <span style="font-size:1.4rem;">{{ s.icon }}</span>
                <span class="badge rounded-pill"
                      [style.background]="s.color"
                      style="font-size:.6rem;">
                  {{ s.sub }}
                </span>
              </div>
              <div style="font-size:1.6rem;font-weight:700;color:#0b3d52;
                          font-family:'Playfair Display',serif;line-height:1;">
                {{ s.value }}
              </div>
              <div style="font-size:.7rem;color:#5a7a89;margin-top:3px;">
                {{ s.label }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Notifications récentes -->
      <div class="card border-0"
           style="border-radius:12px;
                  box-shadow:0 2px 12px rgba(12,31,40,.08);">
        <div class="card-header bg-white border-0 d-flex
                    align-items-center justify-content-between py-3 px-4"
             style="border-radius:12px 12px 0 0;">
          <h6 class="mb-0 fw-bold" style="color:#0b3d52;">
            🔔 Notifications récentes
          </h6>
          <button class="btn btn-sm"
                  style="background:#f5ede0;color:#1a7fa0;
                         font-size:.72rem;font-weight:600;"
                  (click)="markAll()">
            Tout marquer lu
          </button>
        </div>
        <div class="card-body p-0">
          <div *ngIf="notifications.length === 0"
               class="text-center py-5 text-muted">
            <div style="font-size:2rem;">🎉</div>
            <p class="small mb-0">Aucune notification</p>
          </div>
          <div *ngFor="let n of notifications; let last = last"
               class="d-flex align-items-start gap-3 px-4 py-3"
               [style.background]="n.lu ? 'transparent' : '#f0f9ff'"
               [style.border-bottom]="!last ? '1px solid #f0e8d8' : 'none'">
            <div class="rounded-circle d-flex align-items-center
                        justify-content-center flex-shrink-0"
                 style="width:36px;height:36px;background:#e8f4f9;">
              <span>{{ getIcon(n.type) }}</span>
            </div>
            <div class="flex-grow-1">
              <div class="fw-semibold" style="font-size:.8rem;color:#0c1f28;">
                {{ n.titre }}
              </div>
              <div style="font-size:.73rem;color:#5a7a89;">
                {{ n.message }}
              </div>
              <div style="font-size:.65rem;color:#9aacb4;margin-top:2px;">
                {{ n.createdAt | date:'dd/MM/yyyy HH:mm' }}
              </div>
            </div>
            <span *ngIf="!n.lu"
                  class="badge rounded-pill"
                  style="background:#1a7fa0;font-size:.5rem;
                         align-self:center;">
              Nouveau
            </span>
          </div>
        </div>
      </div>

      <!-- Actions rapides -->
      <div class="row g-3 mt-2">
        <div class="col-12">
          <h6 class="fw-bold mb-3" style="color:#0b3d52;">Actions rapides</h6>
        </div>
        <div class="col-6 col-md-3">
          <a routerLink="/admin/biens"
             class="card border-0 text-decoration-none h-100"
             style="border-radius:12px;
                    background:linear-gradient(135deg,#1a7fa0,#0b3d52);
                    transition:transform .2s;">
            <div class="card-body p-3 text-center text-white">
              <div style="font-size:1.5rem;">🏠</div>
              <div style="font-size:.78rem;font-weight:600;margin-top:.3rem;">
                Gérer les biens
              </div>
            </div>
          </a>
        </div>
        <div class="col-6 col-md-3">
          <a routerLink="/admin/reservations"
             class="card border-0 text-decoration-none h-100"
             style="border-radius:12px;
                    background:linear-gradient(135deg,#e8a830,#f0bc55);
                    transition:transform .2s;">
            <div class="card-body p-3 text-center text-white">
              <div style="font-size:1.5rem;">📅</div>
              <div style="font-size:.78rem;font-weight:600;margin-top:.3rem;">
                Réservations
              </div>
            </div>
          </a>
        </div>
        <div class="col-6 col-md-3">
          <a routerLink="/admin/messages"
             class="card border-0 text-decoration-none h-100"
             style="border-radius:12px;
                    background:linear-gradient(135deg,#2d8a52,#3aad6a);
                    transition:transform .2s;">
            <div class="card-body p-3 text-center text-white">
              <div style="font-size:1.5rem;">📩</div>
              <div style="font-size:.78rem;font-weight:600;margin-top:.3rem;">
                Messages
              </div>
            </div>
          </a>
        </div>
        <div class="col-6 col-md-3">
          <a href="/" target="_blank"
             class="card border-0 text-decoration-none h-100"
             style="border-radius:12px;
                    background:linear-gradient(135deg,#5bc8e8,#2da0c8);
                    transition:transform .2s;">
            <div class="card-body p-3 text-center text-white">
              <div style="font-size:1.5rem;">🌐</div>
              <div style="font-size:.78rem;font-weight:600;margin-top:.3rem;">
                Voir le site
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  `
})
export class Dashboard implements OnInit {

  stats: DashboardStats | null = null;
  notifications: Notification[] = [];

  statCards: any[] = [];

  constructor(
 private adminService: AdminService,
  private notifService: NotificationService,
  private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadStats();
    this.loadNotifications();
  }

loadStats(): void {
  this.adminService.getDashboard().subscribe({
    next: stats => {
      this.stats = stats;
      this.statCards = [
        { icon:'🏠', value:stats.totalBiens, label:'Biens total',
          sub:stats.biensActifs+' actifs', color:'#1a7fa0' },
        { icon:'📅', value:stats.totalReservations, label:'Réservations',
          sub:stats.reservationsEnAttente+' en attente', color:'#e8a830' },
        { icon:'📩', value:stats.messagesNonLus, label:'Messages non lus',
          sub:'non lus', color:'#2d8a52' },
        { icon:'🔔', value:stats.notificationsNonLues, label:'Notifications',
          sub:'non lues', color:'#5bc8e8' },
      ];
      this.cdr.detectChanges();
    }
  });
}

loadNotifications(): void {
  this.notifService.getAll().subscribe({
    next: notifs => {
      this.notifications = notifs.slice(0, 8);
      this.cdr.detectChanges();
    }
  });
}

  markAll(): void {
    this.notifService.markAllAsRead().subscribe(() => {
      this.loadNotifications();
    });
  }

  getIcon(type: string): string {
    const icons: Record<string, string> = {
      'NOUVELLE_RESERVATION': '📅',
      'NOUVEAU_MESSAGE': '📩',
      'BIEN_SOUMIS': '🏠',
      'SYSTEME': '⚙️'
    };
    return icons[type] || '🔔';
  }
}