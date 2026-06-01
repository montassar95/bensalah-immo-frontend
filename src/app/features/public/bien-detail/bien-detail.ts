import { Component, OnInit, Inject, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { BienService } from '../../../core/services/bien.service';
import { ReservationService } from '../../../core/services/reservation.service';
import { Bien, ReservationRequest } from '../../../core/models/models';
import { FooterComponent } from '../../../shared/components/footer/footer';
import { NavbarComponent } from '../../../shared/components/navbar/navbar';
import { WaFabComponent } from '../../../shared/components/wa-fab/wa-fab';
import { FavoriBtnComponent } from '../../../shared/components/favori-btn/favori-btn.component';
import { ShareBtnComponent } from '../../../shared/components/share-btn/share-btn.component';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-bien-detail',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule,
    TranslateModule, NavbarComponent, FooterComponent,
    WaFabComponent, FavoriBtnComponent, ShareBtnComponent
  ],
  templateUrl: './bien-detail.html',
  styleUrls: ['./bien-detail.scss']
})
export class BienDetail implements OnInit {

  bien: Bien | null = null;
  loading = false;
  activeImg = 0;
  sending = false;
  success = false;
  error = false;
  sub = false;
  openedVideos: boolean[] = [];

  // Lightbox
  lightboxOpen = false;
  lbIndex = 0;

  // Calendrier
  currentMonth = new Date();
  reservedDates: Set<string> = new Set();

  form: any = {
    clientNom: '', clientPrenom: '',
    clientEmail: '', clientTelephone: '',
    clientPays: '', clientMessage: '',
    dateArrivee: '', dateDepart: '',
    nombrePersonnes: 2
  };

  constructor(
    private sanitizer: DomSanitizer,
    public cdr: ChangeDetectorRef,
    private route: ActivatedRoute,
    private bienService: BienService,
    private reservationService: ReservationService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) this.loadBien(+id);
  }

  loadBien(id: number): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.bienService.getById(id).subscribe({
      next: b => {
        this.bien = b;
        this.loading = false;
        this.openedVideos = new Array(b.videoUrls?.length || 0).fill(false);
        this.loadReservations(id);
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadReservations(bienId: number): void {
    const url = `${environment.apiUrl}/biens/${bienId}/reservations/dates`;
    fetch(url)
      .then(r => r.json())
      .then((dates: any[]) => {
        this.reservedDates = new Set<string>();
        dates.forEach((d: any) => {
          const start = new Date(d.dateArrivee);
          const end = new Date(d.dateDepart);
          const current = new Date(start);
          while (current <= end) {
            this.reservedDates.add(this.formatDate(current));
            current.setDate(current.getDate() + 1);
          }
        });
        this.cdr.detectChanges();
      })
      .catch(() => {});
  }

  // ══ GALERIE ══
  setImg(i: number): void {
    this.activeImg = i;
    this.cdr.detectChanges();
  }

  prevImg(): void {
    if (!this.bien?.images?.length) return;
    this.activeImg = (this.activeImg - 1 + this.bien.images.length)
      % this.bien.images.length;
    this.cdr.detectChanges();
  }

  nextImg(): void {
    if (!this.bien?.images?.length) return;
    this.activeImg = (this.activeImg + 1) % this.bien.images.length;
    this.cdr.detectChanges();
  }

  // ══ LIGHTBOX ══
  openLightbox(i: number): void {
    this.lbIndex = i;
    this.lightboxOpen = true;
    this.cdr.detectChanges();
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = 'hidden';
    }
  }

  closeLightbox(): void {
    this.lightboxOpen = false;
    this.cdr.detectChanges();
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = '';
    }
  }

  lbPrev(): void {
    if (!this.bien?.images?.length) return;
    this.lbIndex = (this.lbIndex - 1 + this.bien.images.length)
      % this.bien.images.length;
    this.cdr.detectChanges();
  }

  lbNext(): void {
    if (!this.bien?.images?.length) return;
    this.lbIndex = (this.lbIndex + 1) % this.bien.images.length;
    this.cdr.detectChanges();
  }

  // ══ VIDÉOS ══
  openVideo(i: number): void {
    this.openedVideos[i] = true;
    this.cdr.detectChanges();
  }

  getYtThumb(url: string): string {
    const id = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)?.[1];
    return id
      ? `https://img.youtube.com/vi/${id}/maxresdefault.jpg`
      : 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80';
  }

  getYtEmbed(url: string): SafeResourceUrl {
    const id = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)?.[1];
    if (!id) return this.sanitizer.bypassSecurityTrustResourceUrl('about:blank');
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`
    );
  }

  // ══ CALENDRIER ══
  getDaysInMonth(): { date: Date, reserved: boolean }[] {
    const year = this.currentMonth.getFullYear();
    const month = this.currentMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days: { date: Date, reserved: boolean }[] = [];

    for (let i = 0; i < firstDay; i++) {
      days.push({ date: new Date(0), reserved: false });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(year, month, d);
      days.push({ date, reserved: this.reservedDates.has(this.formatDate(date)) });
    }
    return days;
  }

  prevMonth(): void {
    this.currentMonth = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() - 1, 1
    );
    this.cdr.detectChanges();
  }

  nextMonth(): void {
    this.currentMonth = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() + 1, 1
    );
    this.cdr.detectChanges();
  }

  formatDate(d: Date): string {
    if (!d || !d.getTime()) return '';
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  }

  getMonthName(): string {
    return this.currentMonth.toLocaleDateString('fr-FR', {
      month: 'long', year: 'numeric'
    });
  }

  isPast(d: Date): boolean {
    if (!d || !d.getTime()) return true;
    return d < new Date(new Date().setHours(0,0,0,0));
  }

  // ══ FEATURES ══
  getFeatures(): { ico: string, lbl: string }[] {
    if (!this.bien) return [];
    const f = [];
    if (this.bien.piscine)       f.push({ ico:'🏊', lbl:'Piscine' });
    if (this.bien.vueMer)        f.push({ ico:'🌊', lbl:'Vue mer' });
    if (this.bien.wifi)          f.push({ ico:'📡', lbl:'WiFi' });
    if (this.bien.parking)       f.push({ ico:'🅿', lbl:'Parking' });
    if (this.bien.climatisation) f.push({ ico:'❄️', lbl:'Climatisation' });
    if (this.bien.jardin)        f.push({ ico:'🌿', lbl:'Jardin' });
    if (this.bien.animaux)       f.push({ ico:'🐾', lbl:'Animaux OK' });
    if (this.bien.meuble)        f.push({ ico:'🛋', lbl:'Meublé' });
    return f;
  }

  // ══ UTILS ══
  getWA(): string {
    const msg = `Bonjour, intéressé(e) par : ${this.bien?.titre} — ${this.bien?.prix} TND`;
    return `https://wa.me/21600000000?text=${encodeURIComponent(msg)}`;
  }

  getTypeColor(t: string): string {
    const c: Record<string,string> = {
      VACANCES:'#1a7fa0', LONG_SEJOUR:'#2d8a52', COMMERCIAL:'#7a4d8a'
    };
    return c[t] || '#5a7a89';
  }

  getUnit(t: string): string {
    return { VACANCES:'/nuit', LONG_SEJOUR:'/mois', COMMERCIAL:'/mois' }[t] || '';
  }

  // ══ RÉSERVATION ══
  submit(): void {
    this.sub = true;
    if (!this.form.clientNom || !this.form.clientPrenom ||
        !this.form.clientEmail || !this.form.clientTelephone) return;
    this.sending = true;
    this.error = false;
    const req: ReservationRequest = { bienId: this.bien!.id, ...this.form };
    this.reservationService.create(req).subscribe({
      next: () => {
        this.sending = false;
        this.success = true;
        this.loadReservations(this.bien!.id); // refresh calendrier
        this.cdr.detectChanges();
      },
      error: () => {
        this.sending = false;
        this.error = true;
        this.cdr.detectChanges();
      }
    });
  }
}