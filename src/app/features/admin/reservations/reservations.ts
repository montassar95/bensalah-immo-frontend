import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservationService } from '../../../core/services/reservation.service';
import { ReservationResponse } from '../../../core/models/models';

@Component({
  selector: 'app-reservations',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <div class="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h5 class="fw-bold mb-0" style="color:#0b3d52;">Réservations</h5>
          <p class="text-muted small mb-0">{{ reservations.length }} réservation(s)</p>
        </div>
      </div>

      <!-- Filtres statut -->
      <div class="d-flex gap-2 mb-4 flex-wrap">
        <button *ngFor="let s of statuts"
                class="btn btn-sm"
                [style.background]="filtreStatut === s.value ?
                  s.color : '#f5ede0'"
                [style.color]="filtreStatut === s.value ? '#fff' : '#5a7a89'"
                style="font-size:.73rem;border-radius:40px;font-weight:600;"
                (click)="filtreStatut = s.value">
          {{ s.label }}
        </button>
      </div>

      <div class="card border-0"
           style="border-radius:12px;
                  box-shadow:0 2px 12px rgba(12,31,40,.08);">
        <div class="card-body p-0">

          <div *ngIf="loading" class="text-center py-5">
            <div class="spinner-border" style="color:#1a7fa0;"></div>
          </div>

          <div *ngIf="!loading && filtered.length === 0"
               class="text-center py-5 text-muted">
            <div style="font-size:2rem;">📅</div>
            <p class="small mt-2 mb-0">Aucune réservation</p>
          </div>

          <div *ngFor="let r of filtered; let last = last"
               class="p-4"
               [style.border-bottom]="!last ?
                 '1px solid #f0e8d8' : 'none'">

            <div class="d-flex align-items-start
                        justify-content-between flex-wrap gap-3">
              <div class="flex-grow-1">
                <!-- Client -->
                <div class="d-flex align-items-center gap-2 mb-2">
                  <div class="rounded-circle d-flex align-items-center
                              justify-content-center fw-bold"
                       style="width:38px;height:38px;
                              background:#e8f4f9;
                              color:#1a7fa0;font-size:.75rem;
                              flex-shrink:0;">
                    {{ r.clientNom.charAt(0) }}{{ r.clientPrenom.charAt(0) }}
                  </div>
                  <div>
                    <div class="fw-semibold" style="color:#0c1f28;font-size:.85rem;">
                      {{ r.clientNom }} {{ r.clientPrenom }}
                    </div>
                    <div style="font-size:.72rem;color:#5a7a89;">
                      {{ r.clientEmail }} · {{ r.clientTelephone }}
                      <span *ngIf="r.clientPays"> · 🌍 {{ r.clientPays }}</span>
                    </div>
                  </div>
                </div>

                <!-- Bien -->
                <div class="mb-2">
                  <span style="font-size:.78rem;font-weight:600;color:#0b3d52;">
                    🏠 {{ r.bienTitre }}
                  </span>
                </div>

                <!-- Dates -->
                <div class="d-flex flex-wrap gap-3"
                     style="font-size:.73rem;color:#5a7a89;">
                  <span *ngIf="r.dateArrivee">
                    📅 Arrivée : {{ r.dateArrivee | date:'dd/MM/yyyy' }}
                  </span>
                  <span *ngIf="r.dateDepart">
                    📅 Départ : {{ r.dateDepart | date:'dd/MM/yyyy' }}
                  </span>
                  <span *ngIf="r.nombrePersonnes">
                    👥 {{ r.nombrePersonnes }} personnes
                  </span>
                </div>

                <!-- Message -->
                <div *ngIf="r.clientMessage"
                     class="mt-2 p-2 rounded"
                     style="background:#f5ede0;font-size:.73rem;
                            color:#5a7a89;max-width:500px;">
                  💬 {{ r.clientMessage }}
                </div>

                <!-- Date création -->
                <div style="font-size:.65rem;color:#9aacb4;margin-top:.5rem;">
                  Reçue le {{ r.createdAt | date:'dd/MM/yyyy à HH:mm' }}
                </div>
              </div>

              <!-- Actions -->
              <div class="d-flex flex-column align-items-end gap-2">
                <span class="badge rounded-pill"
                      [style.background]="getStatutColor(r.statut)"
                      style="font-size:.65rem;color:#fff;">
                  {{ r.statut }}
                </span>

                <!-- WhatsApp -->
                <a [href]="getWhatsApp(r)"
                   target="_blank"
                   class="btn btn-sm"
                   style="background:#25d366;color:#fff;
                          font-size:.72rem;font-weight:600;">
                  💬 WhatsApp
                </a>

                <!-- Changer statut -->
                <div class="d-flex gap-1 flex-wrap justify-content-end">
                  <button *ngFor="let s of actionStatuts"
                          class="btn btn-sm"
                          [style.background]="s.color"
                          style="color:#fff;font-size:.65rem;"
                          [disabled]="r.statut === s.value"
                          (click)="changeStatut(r.id, s.value)">
                    {{ s.label }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class Reservations implements OnInit {

  reservations: ReservationResponse[] = [];
  loading = false;
  filtreStatut = 'TOUS';

  statuts = [
    { value: 'TOUS',        label: 'Toutes',      color: '#5a7a89' },
    { value: 'EN_ATTENTE',  label: '⏳ En attente', color: '#e8a830' },
    { value: 'CONFIRMEE',   label: '✅ Confirmées', color: '#2d8a52' },
    { value: 'ANNULEE',     label: '❌ Annulées',   color: '#c0392b' },
    { value: 'TERMINEE',    label: '🏁 Terminées',  color: '#5a7a89' },
  ];

  actionStatuts = [
    { value: 'CONFIRMEE', label: '✅ Confirmer', color: '#2d8a52' },
    { value: 'ANNULEE',   label: '❌ Annuler',   color: '#c0392b' },
    { value: 'TERMINEE',  label: '🏁 Terminer',  color: '#5a7a89' },
  ];

  get filtered(): ReservationResponse[] {
    if (this.filtreStatut === 'TOUS') return this.reservations;
    return this.reservations.filter(r => r.statut === this.filtreStatut);
  }

  constructor(private reservationService: ReservationService, 
  private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadReservations();
  }

 loadReservations(): void {
  this.loading = true;
  this.reservationService.getAll().subscribe({
    next: r => {
      this.reservations = r;
      this.loading = false;
      this.cdr.detectChanges();
    },
    error: () => {
      this.loading = false;
      this.cdr.detectChanges();
    }
  });
}

 changeStatut(id: number, statut: string): void {
  this.reservationService.updateStatut(id, statut).subscribe({
    next: () => {
      this.loadReservations();
      this.cdr.detectChanges();
    }
  });
}

  getWhatsApp(r: ReservationResponse): string {
    const msg = `Bonjour ${r.clientPrenom}, votre réservation pour "${r.bienTitre}" est confirmée. Ben Salah Services`;
    return `https://wa.me/${r.clientTelephone.replace(/\D/g,'')}?text=${encodeURIComponent(msg)}`;
  }

  getStatutColor(statut: string): string {
    const c: Record<string, string> = {
      'EN_ATTENTE': '#e8a830',
      'CONFIRMEE':  '#2d8a52',
      'ANNULEE':    '#c0392b',
      'TERMINEE':   '#5a7a89'
    };
    return c[statut] || '#5a7a89';
  }
}