import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '../../../../core/services/auth.service';
import { NotificationService } from '../../../../core/services/notification.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="d-flex" style="min-height:100vh;background:#f5ede0;">

      <!-- SIDEBAR -->
      <aside class="d-flex flex-column"
             style="width:240px;min-height:100vh;flex-shrink:0;
                    background:linear-gradient(180deg,#0b3d52,#0d4f69);
                    position:fixed;top:0;left:0;bottom:0;z-index:100;">

        <!-- Logo -->
        <div class="p-4 border-bottom" style="border-color:rgba(255,255,255,.08)!important;">
          <div class="d-flex align-items-center gap-2">
            <div class="rounded-circle d-flex align-items-center justify-content-center"
                 style="width:36px;height:36px;
                        background:linear-gradient(135deg,#1a7fa0,#5bc8e8);
                        flex-shrink:0;">
              <span>🏖</span>
            </div>
            <div>
              <div class="fw-bold text-white" style="font-size:.85rem;line-height:1.1;">
                Ben Salah Services
              </div>
              <div style="font-size:.6rem;color:rgba(255,255,255,.4);">Administration</div>
            </div>
          </div>
        </div>

        <!-- Nav -->
        <nav class="flex-grow-1 p-3">
          <div style="font-size:.55rem;font-weight:800;letter-spacing:.15em;
                      text-transform:uppercase;color:rgba(255,255,255,.25);
                      margin-bottom:.8rem;padding-left:.5rem;">Menu</div>

          <a *ngFor="let item of navItems"
             [routerLink]="item.path"
             class="d-flex align-items-center gap-2 text-decoration-none mb-1"
             style="padding:.65rem .8rem;border-radius:8px;
                    color:rgba(255,255,255,.55);font-size:.8rem;
                    transition:all .2s;"
             [style.background]="isActive(item.path) ?
               'rgba(91,200,232,.15)' : 'transparent'"
             [style.color]="isActive(item.path) ?
               '#5bc8e8' : 'rgba(255,255,255,.55)'">
            <span style="font-size:1rem;">{{ item.icon }}</span>
            <span>{{ item.label }}</span>
            <span *ngIf="item.badge && item.badge > 0"
                  class="ms-auto badge rounded-pill"
                  style="background:#e8a830;font-size:.55rem;">
              {{ item.badge }}
            </span>
          </a>
        </nav>

        <!-- User -->
        <div class="p-3 border-top" style="border-color:rgba(255,255,255,.08)!important;">
          <div class="d-flex align-items-center gap-2 mb-2">
            <div class="rounded-circle d-flex align-items-center justify-content-center
                        fw-bold"
                 style="width:32px;height:32px;
                        background:rgba(91,200,232,.15);
                        color:#5bc8e8;font-size:.7rem;flex-shrink:0;">
              {{ initiales }}
            </div>
            <div>
              <div style="font-size:.75rem;color:#fff;font-weight:600;">{{ nomAdmin }}</div>
              <div style="font-size:.6rem;color:rgba(255,255,255,.35);">Administrateur</div>
            </div>
          </div>
          <button class="btn btn-sm w-100 text-white"
                  style="background:rgba(255,255,255,.07);
                         border:1px solid rgba(255,255,255,.1);
                         font-size:.72rem;"
                  (click)="logout()">
            🚪 Déconnexion
          </button>
        </div>
      </aside>

      <!-- MAIN -->
      <main style="margin-left:240px;flex:1;min-height:100vh;">

        <!-- Topbar -->
        <div class="d-flex align-items-center justify-content-between px-4 py-3
                    border-bottom bg-white sticky-top"
             style="border-color:#e8e0d4!important;">
          <div>
            <h6 class="mb-0 fw-bold" style="color:#0b3d52;">{{ pageTitle }}</h6>
            <p class="mb-0 text-muted" style="font-size:.7rem;">
              Ben Salah Services — Admin
            </p>
          </div>
          <div class="d-flex align-items-center gap-3">
            <span style="font-size:.75rem;color:#5a7a89;">
              {{ today }}
            </span>
            <a routerLink="/admin/messages"
               class="text-decoration-none position-relative">
              <span style="font-size:1.2rem;">📩</span>
              <span *ngIf="unreadCount > 0"
                    class="position-absolute badge rounded-pill"
                    style="top:-4px;right:-6px;
                           background:#e8a830;
                           font-size:.5rem;padding:2px 4px;">
                {{ unreadCount }}
              </span>
            </a>
          </div>
        </div>

        <!-- Router outlet -->
        <div class="p-4">
          <router-outlet></router-outlet>
        </div>

      </main>
    </div>
  `
})
export class AdminLayout implements OnInit {

  unreadCount = 0;
  nomAdmin = '';
  initiales = '';
  pageTitle = 'Dashboard';
  today = '';

  navItems = [
    { path: '/admin/dashboard',    icon: '📊', label: 'Dashboard',     badge: 0 },
    { path: '/admin/biens',        icon: '🏠', label: 'Biens',         badge: 0 },
    { path: '/admin/reservations', icon: '📅', label: 'Réservations',  badge: 0 },
    { path: '/admin/messages',     icon: '📩', label: 'Messages',      badge: 0 },
    { path: '/admin/stats', icon: '📊', label: 'Statistiques', badge: 0 },
  ];

  pageTitles: Record<string, string> = {
    '/admin/dashboard':    'Dashboard',
    '/admin/biens':        'Gestion des biens',
    '/admin/reservations': 'Réservations',
    '/admin/messages':     'Messages',
  };

  constructor(
    private auth: AuthService,
    private notifService: NotificationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const user = this.auth.getUser();
    if (user) {
      this.nomAdmin = user.nom;
      this.initiales = user.nom.substring(0, 2).toUpperCase();
    }

    this.today = new Date().toLocaleDateString('fr-FR', {
      weekday: 'long', day: 'numeric', month: 'long'
    });

    this.loadUnread();

    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd)
    ).subscribe((e: any) => {
      this.pageTitle = this.pageTitles[e.urlAfterRedirects] || 'Admin';
    });
  }

  loadUnread(): void {
    this.notifService.countUnread().subscribe(res => {
      this.unreadCount = res.count;
      this.navItems[3].badge = res.count;
    });
  }

  isActive(path: string): boolean {
    return this.router.url.startsWith(path);
  }

  logout(): void {
    this.auth.logout();
  }
}