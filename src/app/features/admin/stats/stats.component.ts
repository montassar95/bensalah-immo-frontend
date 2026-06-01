import { Component, OnInit, AfterViewInit, ElementRef, ViewChild, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservationService } from '../../../core/services/reservation.service';
import { ContactService } from '../../../core/services/contact.service';
import { AdminService } from '../../../core/services/admin.service';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div>
    <h5 class="fw-bold mb-4" style="color:#0b3d52;">📊 Statistiques</h5>

    <!-- Cards résumé -->
    <div class="row g-3 mb-4">
      <div class="col-6 col-md-3" *ngFor="let s of statCards">
        <div class="card border-0 h-100"
             style="border-radius:12px;box-shadow:0 2px 12px rgba(12,31,40,.08);">
          <div class="card-body p-3">
            <div class="d-flex align-items-center justify-content-between mb-2">
              <span style="font-size:1.4rem;">{{ s.icon }}</span>
              <span class="badge rounded-pill"
                    [style.background]="s.color"
                    style="font-size:.6rem;">{{ s.sub }}</span>
            </div>
            <div style="font-size:1.6rem;font-weight:700;color:#0b3d52;
                        font-family:'Playfair Display',serif;line-height:1;">
              {{ s.value }}
            </div>
            <div style="font-size:.7rem;color:#5a7a89;margin-top:3px;">{{ s.label }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Graphiques -->
    <div class="row g-3">

      <!-- Réservations par mois -->
      <div class="col-12 col-md-8">
        <div class="card border-0 h-100"
             style="border-radius:12px;box-shadow:0 2px 12px rgba(12,31,40,.08);">
          <div class="card-body p-4">
            <h6 class="fw-bold mb-3" style="color:#0b3d52;">
              📅 Réservations par mois
            </h6>
            <canvas #reservChart style="max-height:280px;"></canvas>
          </div>
        </div>
      </div>

      <!-- Réservations par statut -->
      <div class="col-12 col-md-4">
        <div class="card border-0 h-100"
             style="border-radius:12px;box-shadow:0 2px 12px rgba(12,31,40,.08);">
          <div class="card-body p-4">
            <h6 class="fw-bold mb-3" style="color:#0b3d52;">
              📊 Par statut
            </h6>
            <canvas #statutChart style="max-height:280px;"></canvas>
          </div>
        </div>
      </div>

      <!-- Biens par type -->
      <div class="col-12 col-md-6">
        <div class="card border-0"
             style="border-radius:12px;box-shadow:0 2px 12px rgba(12,31,40,.08);">
          <div class="card-body p-4">
            <h6 class="fw-bold mb-3" style="color:#0b3d52;">
              🏠 Biens par type de location
            </h6>
            <canvas #typeChart style="max-height:220px;"></canvas>
          </div>
        </div>
      </div>

      <!-- Messages par mois -->
      <div class="col-12 col-md-6">
        <div class="card border-0"
             style="border-radius:12px;box-shadow:0 2px 12px rgba(12,31,40,.08);">
          <div class="card-body p-4">
            <h6 class="fw-bold mb-3" style="color:#0b3d52;">
              📩 Messages reçus
            </h6>
            <canvas #msgChart style="max-height:220px;"></canvas>
          </div>
        </div>
      </div>

    </div>
  </div>
  `
})
export class StatsComponent implements OnInit, AfterViewInit {

  @ViewChild('reservChart') reservChart!: ElementRef;
  @ViewChild('statutChart') statutChart!: ElementRef;
  @ViewChild('typeChart')   typeChart!: ElementRef;
  @ViewChild('msgChart')    msgChart!: ElementRef;

  statCards: any[] = [];
  reservations: any[] = [];
  messages: any[] = [];

  constructor(
    private reservationService: ReservationService,
    private contactService: ContactService,
    private adminService: AdminService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  ngAfterViewInit(): void {}

  async loadData(): Promise<void> {
    this.adminService.getDashboard().subscribe(stats => {
      this.statCards = [
        { icon:'🏠', value:stats.totalBiens,           label:'Biens total',          sub:stats.biensActifs+' actifs',          color:'#1a7fa0' },
        { icon:'📅', value:stats.totalReservations,    label:'Réservations',          sub:stats.reservationsEnAttente+' attente', color:'#e8a830' },
        { icon:'📩', value:stats.messagesNonLus,       label:'Messages non lus',      sub:'non lus',                             color:'#2d8a52' },
        { icon:'🔔', value:stats.notificationsNonLues, label:'Notifications',         sub:'non lues',                            color:'#5bc8e8' },
      ];
      this.cdr.detectChanges();
    });

    this.reservationService.getAll().subscribe(async reservations => {
      this.reservations = reservations;
      await this.drawCharts();
      this.cdr.detectChanges();
    });

    this.contactService.getAll().subscribe(async messages => {
      this.messages = messages;
      await this.drawMsgChart();
      this.cdr.detectChanges();
    });
  }

  async drawCharts(): Promise<void> {
    const Chart = (await import('chart.js')).Chart;
    const { registerables } = await import('chart.js');
    Chart.register(...registerables);

    // Réservations par mois
    const months = ['Jan','Fév','Mar','Avr','Mai','Juin',
                    'Jul','Aoû','Sep','Oct','Nov','Déc'];
    const byMonth = new Array(12).fill(0);
    this.reservations.forEach(r => {
      const m = new Date(r.createdAt).getMonth();
      byMonth[m]++;
    });

    if (this.reservChart?.nativeElement) {
      new Chart(this.reservChart.nativeElement, {
        type: 'bar',
        data: {
          labels: months,
          datasets: [{
            label: 'Réservations',
            data: byMonth,
            backgroundColor: 'rgba(26,127,160,.7)',
            borderColor: '#1a7fa0',
            borderWidth: 2,
            borderRadius: 6,
          }]
        },
        options: {
          responsive: true,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, ticks: { stepSize: 1 } }
          }
        }
      });
    }

    // Par statut (donut)
    const statutCounts: Record<string,number> = {};
    this.reservations.forEach(r => {
      statutCounts[r.statut] = (statutCounts[r.statut] || 0) + 1;
    });

    if (this.statutChart?.nativeElement) {
      new Chart(this.statutChart.nativeElement, {
        type: 'doughnut',
        data: {
          labels: Object.keys(statutCounts),
          datasets: [{
            data: Object.values(statutCounts),
            backgroundColor: ['#e8a830','#2d8a52','#c0392b','#5a7a89'],
            borderWidth: 0,
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { position: 'bottom', labels: { font: { size: 11 } } }
          }
        }
      });
    }

    // Biens par type
    const typeCounts: Record<string,number> = { VACANCES:0, LONG_SEJOUR:0, COMMERCIAL:0 };
    // On utilise les stats résumées car on n'a pas la liste complète ici
    if (this.typeChart?.nativeElement) {
      new Chart(this.typeChart.nativeElement, {
        type: 'pie',
        data: {
          labels: ['Vacances', 'Long séjour', 'Commercial'],
          datasets: [{
            data: [4, 3, 3], // valeurs exemple — à connecter à l'API
            backgroundColor: ['#1a7fa0','#2d8a52','#7a4d8a'],
            borderWidth: 0,
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { position: 'bottom', labels: { font: { size: 11 } } }
          }
        }
      });
    }
  }

  async drawMsgChart(): Promise<void> {
    const Chart = (await import('chart.js')).Chart;
    const { registerables } = await import('chart.js');
    Chart.register(...registerables);

    const months = ['Jan','Fév','Mar','Avr','Mai','Juin',
                    'Jul','Aoû','Sep','Oct','Nov','Déc'];
    const byMonth = new Array(12).fill(0);
    this.messages.forEach((m: any) => {
      const month = new Date(m.createdAt).getMonth();
      byMonth[month]++;
    });

    if (this.msgChart?.nativeElement) {
      new Chart(this.msgChart.nativeElement, {
        type: 'line',
        data: {
          labels: months,
          datasets: [{
            label: 'Messages',
            data: byMonth,
            borderColor: '#2d8a52',
            backgroundColor: 'rgba(45,138,82,.1)',
            borderWidth: 2,
            fill: true,
            tension: .4,
            pointBackgroundColor: '#2d8a52',
          }]
        },
        options: {
          responsive: true,
          plugins: { legend: { display: false } },
          scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
        }
      });
    }
  }
}