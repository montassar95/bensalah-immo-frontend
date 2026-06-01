import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { NavbarComponent } from '../../../shared/components/navbar/navbar';
import { FooterComponent } from '../../../shared/components/footer/footer';
import { WaFabComponent } from '../../../shared/components/wa-fab/wa-fab';
import { FavoriBtnComponent } from '../../../shared/components/favori-btn/favori-btn.component';
import { FavorisService } from '../../../core/services/favoris.service';
import { BienService } from '../../../core/services/bien.service';
import { Bien } from '../../../core/models/models';

@Component({
  selector: 'app-favoris',
  standalone: true,
  imports: [
    CommonModule, RouterModule, TranslateModule,
    NavbarComponent, FooterComponent, WaFabComponent,
    FavoriBtnComponent
  ],
  template: `
  <app-navbar></app-navbar>

  <div class="fav-header">
    <div class="fav-header__inner">
      <div class="eyebrow">❤️ Mes favoris</div>
      <h1 class="fav-header__title">Mes biens favoris</h1>
      <p class="fav-header__sub">
        <strong>{{ biens.length }}</strong> bien(s) sauvegardé(s)
      </p>
    </div>
  </div>

  <div class="fav-body">
    <div class="fav-body__inner">

      <!-- Loading -->
      <div *ngIf="loading" class="fav-loading">
        <div class="fav-spin"></div>
      </div>

      <!-- Vide -->
      <div *ngIf="!loading && biens.length === 0" class="fav-empty">
        <span>💔</span>
        <h2>Aucun favori pour le moment</h2>
        <p>Explorez nos biens et cliquez sur ❤️ pour sauvegarder vos préférés.</p>
        <a routerLink="/biens" class="fav-empty__btn">
          🏠 Voir nos biens
        </a>
      </div>

      <!-- Grid -->
      <div class="fav-grid" *ngIf="!loading && biens.length > 0">
        <div class="fav-card" *ngFor="let b of biens"
             [routerLink]="['/biens', b.id]">

          <div class="fav-card__img">
            <img *ngIf="b.images && b.images.length > 0" [src]="b.images[0]" [alt]="b.titre" loading="lazy">
            <div *ngIf="!b.images || b.images.length === 0" class="fav-card__noimg">🏠</div>

            <span class="fav-card__type" [style.background]="getTypeColor(b.typeLocation)">
              {{ b.typeLocation }}
            </span>

            <!-- Bouton favori -->
            <div class="fav-card__fav">
              <app-favori-btn [bienId]="b.id"></app-favori-btn>
            </div>
          </div>

          <div class="fav-card__body">
            <h3 class="fav-card__title">{{ b.titre }}</h3>
            <p class="fav-card__loc">📍 {{ b.zone }}, Djerba</p>

            <div class="fav-card__tags">
              <span *ngIf="b.chambres">🛏 {{ b.chambres }} ch.</span>
              <span *ngIf="b.piscine">🏊 Piscine</span>
              <span *ngIf="b.vueMer">🌊 Vue mer</span>
              <span *ngIf="b.wifi">📡 WiFi</span>
            </div>

            <div class="fav-card__foot">
              <div>
                <div class="fav-card__from">à partir de</div>
                <div class="fav-card__price">
                  {{ b.prix }} TND
                  <small>{{ getUnit(b.typeLocation) }}</small>
                </div>
              </div>
              <button class="fav-card__book"
                      (click)="$event.stopPropagation(); bookWA(b)">
                💬 Réserver
              </button>
            </div>
          </div>

        </div>
      </div>

    </div>
  </div>

  <app-footer></app-footer>
  <app-wa-fab></app-wa-fab>
  `,
  styles: [`
    .fav-header {
      background: linear-gradient(135deg,#0b3d52,#1a7fa0);
      padding: calc(60px + 2.5rem) 4vw 2.5rem;
    }
    .fav-header__inner { max-width: 1320px; margin: 0 auto; }
    .eyebrow {
      font-size: .62rem; font-weight: 700;
      letter-spacing: .18em; text-transform: uppercase;
      color: #5bc8e8; margin-bottom: .6rem;
    }
    .fav-header__title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(1.8rem,4vw,2.8rem);
      color: #fff; font-weight: 400; margin: 0 0 .4rem;
    }
    .fav-header__sub {
      color: rgba(255,255,255,.5); font-size: .85rem; margin: 0;
      strong { color: #f0bc55; }
    }

    .fav-body { background: #f5ede0; min-height: 60vh; padding: 2rem 4vw 4rem; }
    .fav-body__inner { max-width: 1320px; margin: 0 auto; }

    .fav-loading {
      display: flex; justify-content: center; padding: 4rem;
    }
    .fav-spin {
      width: 38px; height: 38px;
      border: 3px solid rgba(26,127,160,.15);
      border-top-color: #1a7fa0; border-radius: 50%;
      animation: spin .7s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    .fav-empty {
      text-align: center; padding: 5rem 2rem;
      span { font-size: 4rem; display: block; margin-bottom: 1rem; }
      h2 {
        font-family: 'Playfair Display', serif;
        color: #0b3d52; margin-bottom: .5rem;
      }
      p { color: #5a7a89; font-size: .88rem; margin-bottom: 1.5rem; }
    }
    .fav-empty__btn {
      display: inline-block;
      background: linear-gradient(135deg,#1a7fa0,#0b3d52);
      color: #fff; text-decoration: none;
      padding: .8rem 2rem; border-radius: 10px;
      font-weight: 700; font-size: .88rem;
      transition: all .2s;
      &:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(26,127,160,.4); }
    }

    .fav-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(270px,1fr));
      gap: 1.2rem;
    }
    @media(max-width:480px) { .fav-grid { grid-template-columns: 1fr; } }

    .fav-card {
      background: #fff; border-radius: 16px;
      border: 1px solid rgba(12,31,40,.08);
      overflow: hidden; cursor: pointer;
      transition: all .3s ease;
      box-shadow: 0 2px 10px rgba(12,31,40,.05);
      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 18px 50px rgba(12,31,40,.13);
      }
    }

    .fav-card__img {
      height: 200px; position: relative;
      overflow: hidden; background: #eddcc8;
      img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s; }
      &:hover img { transform: scale(1.06); }
    }
    .fav-card__noimg {
      width: 100%; height: 100%;
      display: flex; align-items: center; justify-content: center;
      font-size: 3rem;
    }
    .fav-card__type {
      position: absolute; top: .7rem; left: .7rem;
      padding: .22rem .7rem; border-radius: 40px;
      font-size: .57rem; font-weight: 800;
      letter-spacing: .07em; text-transform: uppercase;
      color: #fff; z-index: 2;
    }
    .fav-card__fav {
      position: absolute; top: .7rem; right: .7rem; z-index: 2;
    }

    .fav-card__body { padding: 1rem 1.1rem 1.1rem; }
    .fav-card__title {
      font-family: 'Playfair Display', serif;
      font-size: 1rem; color: #0c1f28;
      margin-bottom: .2rem; line-height: 1.2; font-weight: 600;
    }
    .fav-card__loc { font-size: .7rem; color: #5a7a89; margin-bottom: .6rem; }
    .fav-card__tags {
      display: flex; gap: .35rem; flex-wrap: wrap; margin-bottom: .8rem;
      span {
        font-size: .64rem; color: #5a7a89;
        background: #f5ede0; padding: 2px 7px; border-radius: 40px;
      }
    }
    .fav-card__foot {
      display: flex; align-items: center; justify-content: space-between;
      border-top: 1px solid rgba(12,31,40,.07); padding-top: .75rem;
    }
    .fav-card__from {
      font-size: .54rem; text-transform: uppercase;
      letter-spacing: .07em; color: #9aacb4;
    }
    .fav-card__price {
      font-family: 'Playfair Display', serif;
      font-size: 1.15rem; color: #1a7fa0; font-weight: 700;
      small { font-family: sans-serif; font-size: .63rem; color: #5a7a89; }
    }
    .fav-card__book {
      background: #25d366; color: #fff;
      padding: .42rem .9rem; border-radius: 8px;
      border: none; font-weight: 700; font-size: .72rem;
      cursor: pointer; transition: all .2s;
      &:hover { background: #1eba57; transform: translateY(-1px); }
    }
  `]
})
export class FavorisComponent implements OnInit {

  biens: Bien[] = [];
  loading = false;

  constructor(
    private favorisService: FavorisService,
    private bienService: BienService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.favorisService.getIds$().subscribe(() => {
      this.loadFavoris();
    });
  }

  loadFavoris(): void {
    const ids = this.favorisService.getIds();
    if (ids.length === 0) {
      this.biens = [];
      this.cdr.detectChanges();
      return;
    }
    this.loading = true;
    this.bienService.getAll().subscribe({
      next: all => {
        this.biens = all.filter(b => ids.includes(b.id));
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => { this.loading = false; }
    });
  }

  bookWA(b: Bien): void {
    const msg = `Bonjour, je suis intéressé(e) par : ${b.titre} — ${b.prix} TND`;
    window.open(`https://wa.me/21600000000?text=${encodeURIComponent(msg)}`, '_blank');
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
}