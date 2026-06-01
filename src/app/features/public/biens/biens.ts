import { ChangeDetectorRef, Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
 import { BienService } from '../../../core/services/bien.service';
import { Bien } from '../../../core/models/models';
import { FooterComponent } from '../../../shared/components/footer/footer';
import { NavbarComponent } from '../../../shared/components/navbar/navbar';
import { WaFabComponent } from '../../../shared/components/wa-fab/wa-fab';

@Component({
  selector: 'app-biens',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule,
    TranslateModule, NavbarComponent,
    FooterComponent, WaFabComponent
  ],
  template: `
  <app-navbar></app-navbar>

  <!-- Header -->
  <div class="biens-header">
    <div class="biens-header__inner">
      <div class="biens-header__text">
        <div class="eyebrow">{{ 'listings.eyebrow' | translate }}</div>
        <h1 class="biens-header__title">
          {{ 'biens.title' | translate }}
        </h1>
        <p class="biens-header__sub">
          <strong>{{ total }}</strong> {{ 'biens.sub' | translate }}
        </p>
      </div>
    </div>
  </div>

  <!-- Content -->
  <div class="biens-page">
    <div class="biens-page__inner">

      <!-- Sidebar filtres -->
      <!-- Bouton toggle filtres — mobile only -->
<div class="filters-toggle-bar">
  <span>{{ biens.length }} {{ 'biens.sub' | translate }}</span>
  <button class="filters-toggle-btn" (click)="toggleFilters()">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="2"
         stroke-linecap="round" stroke-linejoin="round">
      <line x1="4" y1="6" x2="20" y2="6"/>
      <line x1="4" y1="12" x2="14" y2="12"/>
      <line x1="4" y1="18" x2="10" y2="18"/>
    </svg>
    {{ showFilters ? 'Masquer filtres' : 'Afficher filtres' }}
    <span class="filters-count" *ngIf="activeFiltersCount > 0">
      {{ activeFiltersCount }}
    </span>
  </button>
</div>

      <aside class="biens-filters" [class.filters-open]="showFilters">
        <div class="biens-filters__header">
          <h3>{{ 'biens.filters' | translate }}</h3>
          <button (click)="resetFilters()">
            {{ 'biens.reset' | translate }}
          </button>
        </div>

        <!-- Type location -->
        <div class="filter-group">
          <label class="filter-group__label">Type</label>
          <div class="filter-group__options">
            <button *ngFor="let t of typeLocations"
                    [class.active]="filters.typeLocation === t.value"
                    (click)="setFilter('typeLocation', t.value)"
                    class="filter-chip">
              {{ t.label | translate }}
            </button>
          </div>
        </div>

        <!-- Zone -->
        <div class="filter-group">
          <label class="filter-group__label">Zone</label>
          <div class="filter-group__options">
            <button *ngFor="let z of zones"
                    [class.active]="filters.zone === z"
                    (click)="setFilter('zone', z)"
                    class="filter-chip">
              {{ z }}
            </button>
          </div>
        </div>

        <!-- Prix max -->
        <div class="filter-group">
          <label class="filter-group__label">
            Budget max — {{ filters.prixMax || '∞' }} TND
          </label>
          <input type="range"
                 min="0" max="1000" step="50"
                 [(ngModel)]="filters.prixMax"
                 (ngModelChange)="doSearch()"
                 class="filter-range">
          <div class="filter-range__labels">
            <span>0</span><span>1000 TND</span>
          </div>
        </div>

        <!-- Équipements -->
        <div class="filter-group">
          <label class="filter-group__label">Équipements</label>
          <div class="filter-group__checks">
            <label *ngFor="let e of equipements"
                   class="filter-check">
              <input type="checkbox"
                     [(ngModel)]="e.checked"
                     (ngModelChange)="doSearch()">
              <span>{{ e.label }}</span>
            </label>
          </div>
        </div>

        <button class="filter-submit" (click)="doSearch()">
          🔍 {{ 'search.btn' | translate }}
        </button>
      </aside>

      <!-- Results -->
      <div class="biens-results">

        <!-- Sort bar -->
        <div class="biens-sort">
          <span class="biens-sort__count">
            {{ biens.length }} {{ 'biens.sub' | translate }}
          </span>
          <div class="biens-sort__right">
            <select [(ngModel)]="sortBy" (ngModelChange)="sortBiens()">
              <option value="recent">Plus récents</option>
              <option value="prix_asc">Prix croissant</option>
              <option value="prix_desc">Prix décroissant</option>
              <option value="rating">Mieux notés</option>
            </select>
            <!-- Vue grid/list -->
            <button [class.active]="viewMode === 'grid'"
                    (click)="viewMode = 'grid'"
                    class="view-btn">⊞</button>
            <button [class.active]="viewMode === 'list'"
                    (click)="viewMode = 'list'"
                    class="view-btn">☰</button>
          </div>
        </div>

        <!-- Loading -->
        <div *ngIf="loading" class="biens-loading">
          <div class="spinner"></div>
        </div>

        <!-- Empty -->
        <div *ngIf="!loading && biens.length === 0"
             class="biens-empty">
          <span>🔍</span>
          <h3>{{ 'biens.noResult' | translate }}</h3>
          <p>{{ 'biens.noResultSub' | translate }}</p>
          <button (click)="resetFilters()">
            {{ 'biens.reset' | translate }}
          </button>
        </div>

        <!-- Grid -->
        <div *ngIf="!loading && biens.length > 0"
             class="biens-grid"
             [class.list-mode]="viewMode === 'list'">

          <div class="bien-card"
               *ngFor="let b of biens"
               [class.bien-card--list]="viewMode === 'list'"
               [routerLink]="['/biens', b.id]">

            <!-- Image -->
            <div class="bien-card__img">
              <img *ngIf="b.images && b.images.length > 0"
                   [src]="b.images[0]" [alt]="b.titre"
                   loading="lazy">
              <div *ngIf="!b.images || b.images.length === 0"
                   class="bien-card__no-img">🏠</div>

              <span class="bien-card__badge"
                    [class.badge--hot]="b.featured"
                    [class.badge--dispo]="!b.featured">
                {{ b.featured ? '🔥 Featured' : '✅ Dispo' }}
              </span>
              <span *ngIf="b.piscine" class="bien-card__pool">
                🏊 {{ 'biens.pool' | translate }}
              </span>
              <span *ngIf="b.rating" class="bien-card__rating">
                ⭐ {{ b.rating }}
              </span>

              <!-- Image count -->
              <span *ngIf="b.images && b.images.length > 1"
                    class="bien-card__img-count">
                📷 {{ b.images.length }}
              </span>
            </div>

            <!-- Body -->
            <div class="bien-card__body">
              <div class="bien-card__type-badge"
                   [style.background]="getTypeColor(b.typeLocation)">
                {{ b.typeLocation }}
              </div>
              <h3 class="bien-card__title">{{ b.titre }}</h3>
              <p class="bien-card__loc">📍 {{ b.zone }}, Djerba</p>

              <div class="bien-card__tags">
                <span *ngIf="b.chambres">
                  🛏 {{ b.chambres }} {{ 'biens.beds' | translate }}
                </span>
                <span *ngIf="b.surface">
                  📐 {{ b.surface }} m²
                </span>
                <span *ngIf="b.vueMer">
                  🌊 {{ 'biens.seaView' | translate }}
                </span>
                <span *ngIf="b.wifi">📡 WiFi</span>
                <span *ngIf="b.parking">🅿</span>
                <span *ngIf="b.climatisation">❄️</span>
                <span *ngIf="b.jardin">
                  🌿 {{ 'biens.garden' | translate }}
                </span>
              </div>

              <!-- Description courte -->
              <p *ngIf="viewMode === 'list' && b.description"
                 class="bien-card__desc">
                {{ b.description | slice:0:120 }}...
              </p>

              <div class="bien-card__foot">
                <div>
                  <div class="bien-card__from">à partir de</div>
                  <div class="bien-card__price">
                    {{ b.prix }} TND
                    <small>{{ getUnit(b.typeLocation) }}</small>
                  </div>
                </div>
                <div class="bien-card__actions">
                  <button class="bien-card__wa"
                          (click)="$event.stopPropagation(); bookWA(b)"
                          title="WhatsApp">
                    💬
                  </button>
                  <button class="bien-card__book"
                          (click)="$event.stopPropagation(); bookWA(b)">
                    {{ 'listings.book' | translate }}
                  </button>
                </div>
              </div>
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
  /* ══ HEADER ══ */
  .biens-header {
    background: linear-gradient(135deg,#0b3d52,#1a7fa0);
    padding: calc(60px + 2.5rem) 4vw 2.5rem;
  }
  .biens-header__inner { max-width: 1320px; margin: 0 auto; }
  .eyebrow {
    font-size: .62rem; font-weight: 700;
    letter-spacing: .18em; text-transform: uppercase;
    color: #5bc8e8; margin-bottom: .6rem;
    display: flex; align-items: center; gap: 7px;
  }
  .eyebrow::before {
    content: ''; width: 18px; height: 1px; background: currentColor;
  }
  .biens-header__title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(1.8rem,4vw,2.8rem);
    color: #fff; font-weight: 400; margin: 0 0 .4rem;
  }
  .biens-header__sub { color: rgba(255,255,255,.5); font-size: .85rem; margin: 0; }
  .biens-header__sub strong { color: #f0bc55; font-size: 1rem; }

  /* ══ LAYOUT ══ */
  .biens-page { background: #f5ede0; min-height: 60vh; }
   .biens-page__inner {
  max-width: 1320px; margin: 0 auto;
  padding: 1.5rem 4vw;
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 1.5rem; align-items: start;
}
@media(max-width:860px) {
  .biens-page__inner {
    grid-template-columns: 1fr;
  }
}

  /* ══ FILTERS SIDEBAR ══ */
  .biens-filters {
    background: #fff;
    border-radius: 16px;
    border: 1px solid rgba(12,31,40,.08);
    padding: 1.2rem;
    position: sticky; top: 72px;
    z-index: 10;
    box-shadow: 0 2px 12px rgba(12,31,40,.06);
  }
  /* Mobile : filters en haut, pas sticky */
  @media(max-width:860px) {
    .biens-filters {
      position: static;
      z-index: 1;
    }
  }
  .biens-filters__header {
    display: flex; align-items: center;
    justify-content: space-between; margin-bottom: 1.2rem;
  }
  .biens-filters__header h3 {
    font-family: 'Playfair Display', serif;
    font-size: 1rem; color: #0b3d52; font-weight: 600; margin: 0;
  }
  .biens-filters__header button {
    font-size: .7rem; color: #1a7fa0;
    background: none; border: none; cursor: pointer;
    text-decoration: underline;
  }
  .filter-group {
    margin-bottom: 1.2rem; padding-bottom: 1.2rem;
    border-bottom: 1px solid rgba(12,31,40,.06);
  }
  .filter-group:last-of-type { border-bottom: none; margin-bottom: 0; }
  .filter-group__label {
    font-size: .58rem; font-weight: 700;
    letter-spacing: .12em; text-transform: uppercase;
    color: #5a7a89; display: block; margin-bottom: .6rem;
  }
  .filter-group__options { display: flex; flex-wrap: wrap; gap: .35rem; }
  .filter-chip {
    padding: .28rem .75rem; border-radius: 40px;
    border: 1.5px solid rgba(12,31,40,.1);
    font-size: .7rem; font-weight: 500;
    color: #5a7a89; background: #fdfaf5;
    cursor: pointer; transition: all .15s;
  }
  .filter-chip:hover { border-color: #1a7fa0; color: #1a7fa0; }
  .filter-chip.active {
    background: #1a7fa0; border-color: #1a7fa0;
    color: #fff; font-weight: 700;
  }
  .filter-range { width: 100%; accent-color: #1a7fa0; cursor: pointer; }
  .filter-range__labels {
    display: flex; justify-content: space-between;
    font-size: .62rem; color: #5a7a89; margin-top: .25rem;
  }
  .filter-group__checks { display: flex; flex-direction: column; gap: .45rem; }
  .filter-check {
    display: flex; align-items: center; gap: .45rem;
    font-size: .73rem; color: #5a7a89; cursor: pointer;
  }
  .filter-check input { accent-color: #1a7fa0; }
  .filter-submit {
    width: 100%;
    background: linear-gradient(135deg,#1a7fa0,#0b3d52);
    color: #fff; border: none;
    padding: .7rem; border-radius: 8px;
    font-weight: 700; font-size: .8rem;
    cursor: pointer; transition: all .2s; margin-top: .5rem;
  }
  .filter-submit:hover {
    transform: translateY(-1px);
    box-shadow: 0 5px 16px rgba(26,127,160,.35);
  }

  /* ══ RESULTS ══ */
  .biens-results { min-width: 0; }
  .biens-sort {
    display: flex; align-items: center;
    justify-content: space-between;
    background: #fff; border-radius: 12px;
    border: 1px solid rgba(12,31,40,.08);
    padding: .75rem 1rem; margin-bottom: 1rem;
    flex-wrap: wrap; gap: .5rem;
    position: relative; z-index: 5;
  }
  .biens-sort__count { font-size: .78rem; color: #5a7a89; font-weight: 500; }
  .biens-sort__right { display: flex; align-items: center; gap: .5rem; }
  .biens-sort__right select {
    padding: .3rem .6rem;
    border: 1px solid rgba(12,31,40,.1);
    border-radius: 6px; font-size: .73rem;
    color: #0c1f28; background: #f5ede0; outline: none;
  }
  .view-btn {
    width: 30px; height: 30px;
    border: 1px solid rgba(12,31,40,.1);
    border-radius: 6px; background: #fdfaf5;
    color: #5a7a89; cursor: pointer; font-size: .82rem;
    transition: all .15s;
  }
  .view-btn.active { background: #1a7fa0; border-color: #1a7fa0; color: #fff; }

  .biens-loading { display: flex; justify-content: center; padding: 4rem; }
  .spinner {
    width: 38px; height: 38px;
    border: 3px solid rgba(26,127,160,.15);
    border-top-color: #1a7fa0;
    border-radius: 50%; animation: spin .7s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  .biens-empty {
    text-align: center; padding: 3rem 1.5rem;
    background: #fff; border-radius: 16px;
  }
  .biens-empty span { font-size: 2.5rem; display: block; margin-bottom: .8rem; }
  .biens-empty h3 {
    font-family: 'Playfair Display', serif;
    color: #0b3d52; margin-bottom: .4rem;
  }
  .biens-empty p { color: #5a7a89; font-size: .83rem; margin-bottom: 1.2rem; }
  .biens-empty button {
    background: #1a7fa0; color: #fff;
    border: none; padding: .6rem 1.4rem;
    border-radius: 8px; font-weight: 700; cursor: pointer;
  }

  /* ══ GRID / LIST ══ */
  .biens-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px,1fr));
    gap: 1.1rem;
  }
  .biens-grid.list-mode { grid-template-columns: 1fr; }
  @media(max-width:480px) {
    .biens-grid { grid-template-columns: 1fr; }
  }

  /* ══ CARD ══ */
  .bien-card {
    background: #fff; border-radius: 14px;
    border: 1px solid rgba(12,31,40,.08);
    overflow: hidden; cursor: pointer;
    transition: all .3s ease;
    box-shadow: 0 2px 10px rgba(12,31,40,.05);
    position: relative; z-index: 1;
  }
  .bien-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 18px 50px rgba(12,31,40,.14);
    border-color: transparent; z-index: 2;
  }
  .bien-card--list {
    display: grid;
    grid-template-columns: 240px 1fr;
  }
  @media(max-width:580px) {
    .bien-card--list { grid-template-columns: 1fr; }
  }
  .bien-card__img {
    height: 195px; position: relative;
    overflow: hidden; background: #eddcc8;
  }
  .bien-card--list .bien-card__img {
    height: 100%; min-height: 180px;
  }
  .bien-card__img img {
    width: 100%; height: 100%; object-fit: cover; transition: transform .5s;
  }
  .bien-card:hover .bien-card__img img { transform: scale(1.06); }
  .bien-card__no-img {
    width: 100%; height: 100%;
    display: flex; align-items: center;
    justify-content: center; font-size: 3rem;
  }
  .bien-card__badge {
    position: absolute; top: .6rem; left: .6rem;
    padding: .2rem .65rem; border-radius: 40px;
    font-size: .56rem; font-weight: 800;
    letter-spacing: .07em; text-transform: uppercase; z-index: 2;
  }
  .badge--hot { background: #1a7fa0; color: #fff; }
  .badge--dispo { background: #2d8a52; color: #fff; }
  .bien-card__pool {
    position: absolute; bottom: .6rem; right: .6rem;
    background: rgba(7,34,46,.75); color: #fff;
    padding: .18rem .55rem; border-radius: 6px;
    font-size: .58rem; font-weight: 700; z-index: 2;
  }
  .bien-card__rating {
    position: absolute; bottom: .6rem; left: .6rem;
    background: rgba(7,34,46,.75); color: #fff;
    padding: .18rem .55rem; border-radius: 6px;
    font-size: .65rem; font-weight: 700; z-index: 2;
  }
  .bien-card__img-count {
    position: absolute; top: .6rem; right: .6rem;
    background: rgba(7,34,46,.65); color: #fff;
    padding: .18rem .55rem; border-radius: 6px;
    font-size: .6rem; font-weight: 600; z-index: 2;
  }
  .bien-card__body { padding: .9rem 1rem 1rem; }
  .bien-card__type-badge {
    display: inline-block; padding: .18rem .6rem;
    border-radius: 40px; font-size: .56rem; font-weight: 700;
    color: #fff; margin-bottom: .45rem; letter-spacing: .05em;
  }
  .bien-card__title {
    font-family: 'Playfair Display', serif;
    font-size: .98rem; color: #0c1f28;
    margin-bottom: .2rem; line-height: 1.2; font-weight: 600;
  }
  .bien-card__loc { font-size: .68rem; color: #5a7a89; margin-bottom: .6rem; }
  .bien-card__tags {
    display: flex; gap: .3rem; flex-wrap: wrap; margin-bottom: .75rem;
  }
  .bien-card__tags span {
    font-size: .64rem; color: #5a7a89;
    background: #f5ede0; padding: 2px 7px; border-radius: 40px;
  }
  .bien-card__desc {
    font-size: .76rem; color: #5a7a89; line-height: 1.6; margin-bottom: .75rem;
  }
  .bien-card__foot {
    display: flex; align-items: center; justify-content: space-between;
    border-top: 1px solid rgba(12,31,40,.07); padding-top: .75rem;
  }
  .bien-card__from {
    font-size: .54rem; text-transform: uppercase;
    letter-spacing: .07em; color: #9aacb4;
  }
  .bien-card__price {
    font-family: 'Playfair Display', serif;
    font-size: 1.15rem; color: #1a7fa0; line-height: 1; font-weight: 700;
  }
  .bien-card__price small {
    font-family: sans-serif; font-size: .63rem;
    color: #5a7a89; font-weight: 400;
  }
  .bien-card__actions { display: flex; gap: .35rem; align-items: center; }
  .bien-card__wa {
    width: 32px; height: 32px;
    background: #25d366; color: #fff;
    border: none; border-radius: 7px;
    font-size: .82rem; cursor: pointer; transition: all .2s;
  }
  .bien-card__wa:hover { background: #1eba57; }
  .bien-card__book {
    background: #1a7fa0; color: #fff;
    padding: .4rem .85rem; border-radius: 7px;
    border: none; font-weight: 700; font-size: .7rem;
    cursor: pointer; transition: all .2s;
  }
  .bien-card__book:hover { background: #0b3d52; }

  /* ══ TOGGLE FILTRES MOBILE ══ */
.filters-toggle-bar {
  display: none;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border-radius: 12px;
  border: 1px solid rgba(12,31,40,.08);
  padding: .75rem 1rem;
  margin-bottom: 1rem;
  grid-column: 1 / -1;
}
@media(max-width:860px) {
  .filters-toggle-bar { display: flex; }
}

.filters-toggle-btn {
  display: flex; align-items: center; gap: .5rem;
  background: linear-gradient(135deg,#1a7fa0,#0b3d52);
  color: #fff; border: none;
  padding: .45rem 1rem; border-radius: 8px;
  font-weight: 700; font-size: .76rem;
  cursor: pointer; transition: all .2s;
}
.filters-toggle-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 14px rgba(26,127,160,.35);
}

.filters-count {
  background: #f0bc55; color: #0b3d52;
  width: 18px; height: 18px;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: .6rem; font-weight: 800;
}

/* Sur mobile filtres cachés par défaut */
@media(max-width:860px) {
  .biens-filters {
    display: none;
    grid-column: 1 / -1;
  }
  .biens-filters.filters-open {
    display: block;
    animation: slideDown .25s ease;
  }
  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-8px); }
    to   { opacity: 1; transform: translateY(0); }
  }
}

/* Sur desktop toujours visible */
@media(min-width:861px) {
  .filters-toggle-bar { display: none; }
  .biens-filters { display: block !important; }
}
`]
})
export class Biens  implements OnInit {

  biens: Bien[] = [];
  loading = false;
  viewMode: 'grid' | 'list' = 'grid';
  sortBy = 'recent';

  filters: any = {
    typeLocation: '',
    zone: '',
    prixMax: '',
    piscine: ''
  };

  equipements = [
    { key: 'piscine',       label: '🏊 Piscine',   checked: false },
    { key: 'vueMer',        label: '🌊 Vue mer',    checked: false },
    { key: 'wifi',          label: '📡 WiFi',       checked: false },
    { key: 'parking',       label: '🅿 Parking',    checked: false },
    { key: 'climatisation', label: '❄️ Clim',       checked: false },
    { key: 'jardin',        label: '🌿 Jardin',     checked: false },
    { key: 'animaux',       label: '🐾 Animaux',    checked: false },
    { key: 'meuble',        label: '🛋 Meublé',     checked: false },
  ];

  typeLocations = [
    { value: '',             label: 'Tous' },
    { value: 'VACANCES',     label: 'search.tabs.vac' },
    { value: 'LONG_SEJOUR',  label: 'search.tabs.long' },
    { value: 'COMMERCIAL',   label: 'search.tabs.com' },
  ];

  zones = ['Houmt Souk', 'Midoun', 'Sidi Mahres', 'Aghir', 'Erriadh'];

  get total(): number { return this.biens.length; }

  constructor(private bienService: BienService,
  private cdr: ChangeDetectorRef,
  @Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    this.loadAll();
  }

 loadAll(): void {
  this.loading = true;
  this.bienService.getAll().subscribe({
    next: b => {
      this.biens = b;
      this.loading = false;
      this.cdr.detectChanges();
    },
    error: () => {
      this.loading = false;
      this.cdr.detectChanges();
    }
  });
}

  doSearch(): void {
    this.loading = true;
    const params: any = {};

    if (this.filters.typeLocation) params.typeLocation = this.filters.typeLocation;
    if (this.filters.zone)         params.zone = this.filters.zone;
    if (this.filters.prixMax)      params.prixMax = this.filters.prixMax;

    this.equipements
      .filter(e => e.checked)
      .forEach(e => { params[e.key] = true; });

    this.bienService.search(params).subscribe({
      next: b => { this.biens = b; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  setFilter(key: string, value: string): void {
    this.filters[key] = this.filters[key] === value ? '' : value;
    this.doSearch();
  }

  resetFilters(): void {
    this.filters = { typeLocation:'', zone:'', prixMax:'', piscine:'' };
    this.equipements.forEach(e => e.checked = false);
    this.loadAll();
  }

  sortBiens(): void {
    switch(this.sortBy) {
      case 'prix_asc':
        this.biens.sort((a,b) => a.prix - b.prix); break;
      case 'prix_desc':
        this.biens.sort((a,b) => b.prix - a.prix); break;
      case 'rating':
        this.biens.sort((a,b) => (b.rating||0) - (a.rating||0)); break;
      default:
        this.biens.sort((a,b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    }
  }

  bookWA(b: Bien): void {
    const msg = `Bonjour, je suis intéressé(e) par : ${b.titre} — ${b.prix} TND`;
    window.open(`https://wa.me/21600000000?text=${encodeURIComponent(msg)}`, '_blank');
  }

  getTypeColor(type: string): string {
    const c: Record<string,string> = {
      'VACANCES': '#1a7fa0',
      'LONG_SEJOUR': '#2d8a52',
      'COMMERCIAL': '#7a4d8a'
    };
    return c[type] || '#5a7a89';
  }

  getUnit(type: string): string {
    const u: Record<string,string> = {
      VACANCES: '/nuit', LONG_SEJOUR: '/mois', COMMERCIAL: '/mois'
    };
    return u[type] || '';
  }

  showFilters = false;

toggleFilters(): void {
  this.showFilters = !this.showFilters;
}
get activeFiltersCount(): number {
  let count = 0;
  if (this.filters.typeLocation) count++;
  if (this.filters.zone) count++;
  if (this.filters.prixMax) count++;
  this.equipements.forEach(e => { if (e.checked) count++; });
  return count;
}
}