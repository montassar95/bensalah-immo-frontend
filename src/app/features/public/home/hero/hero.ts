import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';
import { BienService } from '../../../../core/services/bien.service';
import { LangService } from '../../../../core/services/lang.service';
import { Bien } from '../../../../core/models/models';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule, FormsModule],
  template: `
  <div class="page-wrap">

    <!-- ══ HERO FULLSCREEN ══ -->
    <section class="hero">

      <!-- Slideshow -->
      <div class="hero__bg">
        <div *ngFor="let s of slides; let i = index"
             class="hero__slide"
             [class.active]="activeSlide === i"
             [style.background-image]="'url('+s+')'">
        </div>
        <div class="hero__overlay"></div>
      </div>

      <!-- Slide dots -->
      <div class="hero__dots">
        <button *ngFor="let s of slides; let i = index"
                class="hero__dot"
                [class.active]="activeSlide === i"
                (click)="goSlide(i)">
        </button>
      </div>

      <!-- Top right badges -->
      <div class="hero__badges">
        <div class="hero__badge-live">
          <span class="dot"></span>
          {{ 'hero.live' | translate }}
        </div>
        <div class="hero__badge-sun">☀️ 32°C · Djerba</div>
      </div>

      <!-- Main content — centré verticalement -->
      <div class="hero__body">

        <div class="hero__label">
          {{ 'hero.eyebrow' | translate }}
        </div>

        <h1 class="hero__title">
          {{ 'hero.tagline1' | translate }}
          <em>{{ 'hero.tagline2' | translate }}</em>
        </h1>

        <p class="hero__sub">{{ 'hero.sub' | translate }}</p>

        <!-- Stats -->
        <div class="hero__stats">
          <div class="hero__stat" *ngFor="let s of stats">
            <span class="hero__stat-n">{{ s.val }}</span>
            <span class="hero__stat-l">{{ s.lbl | translate }}</span>
          </div>
        </div>

        <!-- CTAs -->
        <div class="hero__ctas">
          <button class="hero__cta-main" (click)="scrollToSearch()">
            🏊 {{ 'hero.btn1' | translate }}
          </button>
          <a href="https://wa.me/21600000000" target="_blank"
             class="hero__cta-ghost">
            {{ 'hero.btn2' | translate }}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </a>
        </div>

        <!-- Flags -->
        <div class="hero__flags">
          <img *ngFor="let f of flags"
               [src]="'https://flagcdn.com/w40/'+f.code+'.png'"
               [alt]="f.name" [title]="f.name" width="26">
          <span class="hero__flags-lbl">{{ 'hero.flags' | translate }}</span>
        </div>

      </div>

      <!-- Featured panels — desktop -->
      <div class="hero__panels" [class.rtl]="isRtl"
           *ngIf="featured.length > 0">
        <div class="hero__panel"
             *ngFor="let b of featured.slice(0,2)"
             [routerLink]="['/biens', b.id]">
          <div class="hero__panel-img">
            <img *ngIf="b.images && b.images.length > 0" [src]="b.images[0]" [alt]="b.titre">
            <div *ngIf="!b.images || b.images.length === 0" class="hero__panel-ph">🏠</div>
          </div>
          <div class="hero__panel-info">
            <div class="hero__panel-tag">⭐ Featured</div>
            <div class="hero__panel-name">{{ b.titre }}</div>
            <div class="hero__panel-loc">📍 {{ b.zone }}</div>
          </div>
          <div class="hero__panel-price">
            {{ b.prix }}<small> TND</small>
          </div>
        </div>
      </div>

      <!-- Wave bottom -->
      <div class="hero__wave">
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none">
          <path d="M0,28 C480,56 960,0 1440,28 L1440,56 L0,56Z"
                fill="var(--page-bg)"/>
        </svg>
      </div>

    </section>

    <!-- ══ SEARCH ══ -->
    <div class="search-wrap" id="search-section">
      <div class="search-inner">

        <!-- Tabs -->
        <div class="search-tabs">
          <button *ngFor="let t of tabs"
                  class="search-tab"
                  [class.on]="activeTab === t.key"
                  (click)="onTabChange(t.key)">
            {{ t.label | translate }}
            <span class="search-tab-n">{{ t.count }}</span>
          </button>
        </div>

        <!-- Fields -->
        <div class="search-fields">

          <div class="sf">
            <label>📍 {{ 'search.zone' | translate }}</label>
            <select [(ngModel)]="filters.zone">
              <option value="">{{ 'search.allDjerba' | translate }}</option>
              <option value="Houmt Souk">Houmt Souk</option>
              <option value="Midoun">Midoun</option>
              <option value="Sidi Mahres">Sidi Mahres</option>
              <option value="Aghir">Aghir</option>
            </select>
          </div>

          <div class="sf" *ngIf="activeTab === 'vac'">
            <label>🏠 Type</label>
            <select [(ngModel)]="filters.typeBien">
              <option value="">Tous</option>
              <option value="VILLA">Villa 🏊</option>
              <option value="APPARTEMENT">Appartement</option>
              <option value="DAR">Dar 🏺</option>
              <option value="STUDIO">Studio</option>
            </select>
          </div>

          <div class="sf" *ngIf="activeTab === 'long'">
            <label>🏠 Type</label>
            <select [(ngModel)]="filters.typeBien">
              <option value="">Tous</option>
              <option value="APPARTEMENT">Appartement</option>
              <option value="VILLA">Villa</option>
              <option value="STUDIO">Studio</option>
            </select>
          </div>

          <div class="sf" *ngIf="activeTab === 'com'">
            <label>🏢 Type</label>
            <select [(ngModel)]="filters.typeBien">
              <option value="">Tous</option>
              <option value="LOCAL_COMMERCIAL">Local</option>
              <option value="GARAGE">Garage</option>
              <option value="BUREAU">Bureau</option>
            </select>
          </div>

          <div class="sf">
            <label>💰 Budget {{ activeTab === 'vac' ? '/nuit' : '/mois' }}</label>
            <select [(ngModel)]="filters.prixMax">
              <option value="">{{ 'search.indifferent' | translate }}</option>
              <option *ngIf="activeTab==='vac'" value="150">≤ 150 TND</option>
              <option *ngIf="activeTab==='vac'" value="300">≤ 300 TND</option>
              <option *ngIf="activeTab==='vac'" value="500">≤ 500 TND</option>
              <option *ngIf="activeTab!=='vac'" value="800">≤ 800 TND</option>
              <option *ngIf="activeTab!=='vac'" value="1500">≤ 1500 TND</option>
              <option *ngIf="activeTab!=='vac'" value="3000">≤ 3000 TND</option>
            </select>
          </div>

          <div class="sf" *ngIf="activeTab==='vac'">
            <label>🏊 Piscine</label>
            <select [(ngModel)]="filters.piscine">
              <option value="">{{ 'search.indifferent' | translate }}</option>
              <option value="true">{{ 'search.yes' | translate }}</option>
              <option value="false">{{ 'search.no' | translate }}</option>
            </select>
          </div>

          <button class="sf-btn" (click)="doSearch()">
            🔍 {{ 'search.btn' | translate }}
          </button>

        </div>
      </div>
    </div>

    <!-- ══ LISTINGS ══ -->
    <section class="listings">
      <div class="listings-inner">

        <div class="listings-head">
          <div>
            <div class="eyebrow">{{ 'listings.eyebrow' | translate }}</div>
            <h2 class="sec-title">
              {{ 'listings.title' | translate }}
              <em>{{ 'listings.titleEm' | translate }}</em>
            </h2>
          </div>
          <a routerLink="/biens" class="see-all">
            {{ 'listings.seeAll' | translate }} →
          </a>
        </div>

        <div *ngIf="loading" class="listings-loader">
          <div class="spin"></div>
        </div>

        <div class="listings-grid" *ngIf="!loading">

          <div *ngIf="biens.length === 0" class="listings-empty">
            <span>🏠</span>
            <p>Aucun bien disponible</p>
          </div>

          <div class="bcard" *ngFor="let b of biens"
               [routerLink]="['/biens', b.id]">

            <div class="bcard__img">
              <img *ngIf="b.images && b.images.length > 0"
                   [src]="b.images[0]" [alt]="b.titre" loading="lazy">
              <div *ngIf="!b.images || b.images.length === 0" class="bcard__nimg">🏠</div>

              <span class="bcard__badge"
                    [class.hot]="b.featured"
                    [class.ok]="!b.featured">
                {{ b.featured ? '🔥 Featured' : '✅ Dispo' }}
              </span>
              <span *ngIf="b.piscine" class="bcard__pool">🏊 Piscine</span>
              <span *ngIf="b.rating" class="bcard__stars">⭐ {{ b.rating }}</span>
            </div>

            <div class="bcard__body">
              <div class="bcard__type"
                   [style.color]="getTypeColor(b.typeLocation)">
                {{ b.typeLocation }}
              </div>
              <h3 class="bcard__name">{{ b.titre }}</h3>
              <p class="bcard__loc">📍 {{ b.zone }}</p>

              <div class="bcard__tags">
                <span *ngIf="b.chambres">🛏 {{ b.chambres }} ch.</span>
                <span *ngIf="b.vueMer">🌊 Vue mer</span>
                <span *ngIf="b.wifi">📡 WiFi</span>
                <span *ngIf="b.parking">🅿</span>
                <span *ngIf="b.piscine">🏊</span>
              </div>

              <div class="bcard__foot">
                <div>
                  <div class="bcard__from">{{ 'listings.from' | translate }}</div>
                  <div class="bcard__price">
                    {{ b.prix }} TND
                    <small>{{ getUnit(b.typeLocation) | translate }}</small>
                  </div>
                </div>
                <button class="bcard__btn"
                        (click)="$event.stopPropagation(); bookNow(b)">
                  {{ 'listings.book' | translate }}
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

  </div>
  `,
  styles: [`
    /* ══ PAGE ══ */
    :host { display: block; }
    .page-wrap {
      --page-bg: #fdfaf5;
      --ink: #0c1f28;
      --pool: #1a7fa0;
      --sky: #0b3d52;
      --aqua: #5bc8e8;
      --sun: #f0bc55;
      --sand: #f5ede0;
      --mist: #5a7a89;
      --border: rgba(12,31,40,.08);
    }

    /* ══ HERO ══ */
    .hero {
      height: 100svh;
      min-height: 600px;
      max-height: 1000px;
      position: relative;
      display: flex;
      align-items: center;
      overflow: hidden;
    }

    /* BG slideshow */
    .hero__bg {
      position: absolute; inset: 0; z-index: 0;
    }
    .hero__slide {
      position: absolute; inset: 0;
      background-size: cover;
      background-position: center;
      opacity: 0;
      transition: opacity 1.8s ease;
    }
    .hero__slide.active { opacity: 1; }
    .hero__overlay {
      position: absolute; inset: 0;
      background:
        linear-gradient(105deg,
          rgba(7,34,46,.88) 0%,
          rgba(7,34,46,.55) 45%,
          rgba(7,34,46,.2) 100%),
        linear-gradient(to bottom,
          rgba(7,34,46,.5) 0%,
          transparent 40%,
          rgba(7,34,46,.6) 100%);
    }

    /* Dots */
    .hero__dots {
      position: absolute;
      left: 5vw; bottom: 5rem;
      z-index: 10;
      display: flex; gap: .4rem;
    }
    .hero__dot {
      width: 6px; height: 6px; border-radius: 50%;
      background: rgba(255,255,255,.3);
      border: none; cursor: pointer; padding: 0;
      transition: all .3s;
    }
    .hero__dot.active {
      width: 22px; border-radius: 3px; background: #fff;
    }

    /* Top right badges */
    .hero__badges {
      position: absolute;
      top: calc(64px + 1rem);
      right: 5vw; z-index: 10;
      display: flex; gap: .5rem; align-items: center;
    }
    .hero__badge-live {
      display: flex; align-items: center; gap: 5px;
      background: rgba(0,0,0,.3);
      backdrop-filter: blur(16px);
      border: 1px solid rgba(255,255,255,.1);
      border-radius: 40px;
      padding: .28rem .8rem;
      font-size: .65rem; color: rgba(255,255,255,.8);
    }
    .hero__badge-live .dot {
      width: 6px; height: 6px; border-radius: 50%;
      background: #22c55e;
      animation: pulse 2s infinite;
    }
    @keyframes pulse {
      0%,100% { opacity:1; }
      50% { opacity:.3; }
    }
    .hero__badge-sun {
      background: rgba(232,168,48,.85);
      backdrop-filter: blur(16px);
      border-radius: 40px;
      padding: .28rem .8rem;
      font-size: .65rem; font-weight: 700; color: #0b3d52;
    }

    /* Body content */
    .hero__body {
      position: relative; z-index: 5;
      padding: 0 5vw;
      max-width: 1320px;
      width: 100%;
      margin: 0 auto;
    }
    .hero__label {
      font-size: .6rem; font-weight: 700;
      letter-spacing: .28em; text-transform: uppercase;
      color: var(--aqua);
      margin-bottom: 1.1rem;
      display: flex; align-items: center; gap: 8px;
      animation: fUp .6s .2s both;
    }
    .hero__label::before {
      content: '';
      width: 24px; height: 1px;
      background: var(--aqua);
    }
    .hero__title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(2.2rem,5.5vw,4.8rem);
      color: #fff;
      line-height: 1.08;
      font-weight: 400;
      letter-spacing: -.02em;
      margin: 0 0 1rem;
      text-shadow: 0 2px 24px rgba(0,0,0,.35);
      animation: fUp .6s .35s both;
    }
    .hero__title em {
      font-style: italic;
      color: var(--sun);
      margin-left: .3em;
    }
    .hero__sub {
      font-size: clamp(.8rem,.8vw,.92rem);
      color: rgba(255,255,255,.65);
      line-height: 1.8;
      max-width: 440px;
      margin: 0 0 1.8rem;
      font-weight: 300;
      text-shadow: 0 1px 10px rgba(0,0,0,.4);
      animation: fUp .6s .5s both;
    }
    .hero__stats {
      display: flex; gap: 2.5rem;
      padding: .9rem 0; margin-bottom: 1.8rem;
      border-top: 1px solid rgba(255,255,255,.1);
      border-bottom: 1px solid rgba(255,255,255,.1);
      animation: fUp .6s .65s both;
    }
    .hero__stat {
      display: flex; flex-direction: column; gap: 3px;
    }
    .hero__stat-n {
      font-family: 'Playfair Display', serif;
      font-size: clamp(1.5rem,2.5vw,2rem);
      color: #fff; font-weight: 600; line-height: 1;
    }
    .hero__stat-l {
      font-size: .55rem; letter-spacing: .1em;
      text-transform: uppercase;
      color: rgba(255,255,255,.32);
    }
    .hero__ctas {
      display: flex; gap: .7rem; flex-wrap: wrap;
      animation: fUp .6s .8s both;
    }
    .hero__cta-main {
      background: linear-gradient(135deg, var(--pool), var(--sky));
      color: #fff; border: none;
      padding: .8rem 1.8rem;
      border-radius: 10px;
      font-weight: 700; font-size: .88rem;
      display: flex; align-items: center; gap: 7px;
      cursor: pointer;
      box-shadow: 0 8px 28px rgba(26,127,160,.45);
      transition: all .25s;
    }
    .hero__cta-main:hover {
      transform: translateY(-2px);
      box-shadow: 0 14px 36px rgba(26,127,160,.55);
    }
    .hero__cta-ghost {
      color: rgba(255,255,255,.75);
      border: 1.5px solid rgba(255,255,255,.2);
      padding: .8rem 1.8rem;
      border-radius: 10px;
      font-weight: 500; font-size: .88rem;
      display: flex; align-items: center; gap: 7px;
      text-decoration: none; transition: all .2s;
    }
    .hero__cta-ghost:hover {
      color: #fff; border-color: rgba(255,255,255,.55);
      background: rgba(255,255,255,.06);
    }
    .hero__flags {
      display: flex; align-items: center;
      gap: .45rem; margin-top: 1.5rem; flex-wrap: wrap;
      animation: fUp .6s .95s both;
    }
    .hero__flags img {
      border-radius: 3px;
      filter: drop-shadow(0 1px 4px rgba(0,0,0,.45));
      transition: transform .2s;
    }
    .hero__flags img:hover { transform: scale(1.2) translateY(-2px); }
    .hero__flags-lbl {
      font-size: .6rem;
      color: rgba(255,255,255,.3);
      letter-spacing: .08em;
      margin-left: .3rem;
    }

    /* Featured panels */
    .hero__panels {
      position: absolute;
      right: 4vw; top: 50%;
      transform: translateY(-50%);
      z-index: 6;
      display: none;
      flex-direction: column; gap: .65rem;
      width: clamp(230px,19vw,270px);
      animation: fRight .7s .6s both;
    }
    .hero__panels.rtl {
      right: auto; left: 4vw;
    }
    @media(min-width:1000px) { .hero__panels { display: flex; } }
    @keyframes fRight {
      from { opacity:0; transform: translateY(-50%) translateX(20px); }
      to   { opacity:1; transform: translateY(-50%) translateX(0); }
    }
    .hero__panel {
      background: rgba(7,34,46,.65);
      backdrop-filter: blur(24px);
      border: 1px solid rgba(255,255,255,.1);
      border-radius: 14px; overflow: hidden;
      display: flex; cursor: pointer;
      transition: transform .28s, box-shadow .28s;
    }
    .hero__panel:hover {
      transform: translateX(-5px);
      box-shadow: 0 8px 28px rgba(0,0,0,.35);
    }
    .hero__panels.rtl .hero__panel:hover {
      transform: translateX(5px);
    }
    .hero__panel-img {
      width: 72px; flex-shrink: 0;
    }
    .hero__panel-img img {
      width: 100%; height: 100%; object-fit: cover;
    }
    .hero__panel-ph {
      width: 100%; height: 100%;
      display: flex; align-items: center;
      justify-content: center; font-size: 1.3rem;
      background: rgba(255,255,255,.05);
    }
    .hero__panel-info {
      padding: .7rem .7rem; flex: 1; min-width: 0;
    }
    .hero__panel-tag {
      font-size: .5rem; font-weight: 800;
      letter-spacing: .1em; text-transform: uppercase;
      color: var(--aqua); margin-bottom: 3px;
    }
    .hero__panel-name {
      font-family: 'Playfair Display', serif;
      font-size: .8rem; color: #fff;
      font-weight: 400; white-space: nowrap;
      overflow: hidden; text-overflow: ellipsis;
    }
    .hero__panel-loc {
      font-size: .56rem; color: rgba(255,255,255,.3);
      margin-top: 2px;
    }
    .hero__panel-price {
      font-family: 'Playfair Display', serif;
      font-size: .9rem; color: var(--sun);
      font-weight: 600; padding: .7rem .7rem .7rem 0;
      align-self: center; white-space: nowrap;
    }
    .hero__panel-price small {
      font-family: sans-serif; font-size: .52rem;
      color: rgba(255,255,255,.3); font-weight: 400;
    }

    /* Wave */
    .hero__wave {
      position: absolute; bottom: -1px; left: 0; right: 0;
      z-index: 4; line-height: 0;
    }
    .hero__wave svg { display: block; width: 100%; }

    @keyframes fUp {
      from { opacity:0; transform: translateY(16px); }
      to   { opacity:1; transform: translateY(0); }
    }

    /* ══ SEARCH ══ */
    .search-wrap {
      background: var(--page-bg);
      border-bottom: 1px solid var(--border);
      position: sticky; top: 0; z-index: 100;
      box-shadow: 0 2px 20px rgba(12,31,40,.07);
    }
    .search-inner {
      max-width: 1320px; margin: 0 auto;
    }
    .search-tabs {
      display: flex; overflow-x: auto;
      scrollbar-width: none; padding: 0 4vw;
      border-bottom: 1px solid var(--border);
    }
    .search-tabs::-webkit-scrollbar { display: none; }
    .search-tab {
      display: inline-flex; align-items: center; gap: 6px;
      padding: .8rem 1.2rem; font-size: .76rem; font-weight: 600;
      color: var(--mist); background: none; border: none;
      border-bottom: 2px solid transparent;
      white-space: nowrap; flex-shrink: 0;
      cursor: pointer; transition: all .2s;
    }
    .search-tab.on {
      color: var(--pool); border-bottom-color: var(--pool);
    }
    .search-tab-n {
      font-size: .58rem; font-weight: 800;
      background: var(--pool); color: #fff;
      border-radius: 20px; padding: 1px 7px;
    }
    .search-fields {
      display: flex; flex-wrap: wrap;
      gap: .6rem; padding: .9rem 4vw 1.1rem;
      align-items: flex-end;
    }
    .sf {
      display: flex; flex-direction: column;
      flex: 1; min-width: 120px;
    }
    .sf label {
      font-size: .56rem; font-weight: 700;
      letter-spacing: .1em; text-transform: uppercase;
      color: var(--mist); margin-bottom: 4px;
    }
    .sf select {
      padding: .58rem .7rem;
      border: 1.5px solid var(--border);
      border-radius: 8px; background: var(--sand);
      font-size: .79rem; color: var(--ink);
      outline: none; -webkit-appearance: none;
      cursor: pointer; transition: all .18s;
    }
    .sf select:focus {
      border-color: var(--pool); background: #fff;
      box-shadow: 0 0 0 3px rgba(26,127,160,.1);
    }
    .sf-btn {
      background: linear-gradient(135deg, var(--pool), var(--sky));
      color: #fff; border: none;
      padding: .62rem 1.6rem; border-radius: 8px;
      font-weight: 700; font-size: .8rem;
      cursor: pointer; align-self: flex-end;
      box-shadow: 0 4px 14px rgba(26,127,160,.3);
      transition: all .2s; white-space: nowrap;
    }
    .sf-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 7px 22px rgba(26,127,160,.4);
    }

    /* ══ LISTINGS ══ */
    .listings {
      background: var(--page-bg);
      padding: clamp(3rem,5vw,4.5rem) 0;
    }
    .listings-inner {
      max-width: 1320px; margin: 0 auto; padding: 0 4vw;
    }
    .listings-head {
      display: flex; justify-content: space-between;
      align-items: flex-end; margin-bottom: 2rem;
      gap: 1rem; flex-wrap: wrap;
    }
    .eyebrow {
      font-size: .6rem; font-weight: 700;
      letter-spacing: .2em; text-transform: uppercase;
      color: var(--pool); display: flex; align-items: center;
      gap: 6px; margin-bottom: .5rem;
    }
    .eyebrow::before {
      content: ''; width: 16px; height: 1px;
      background: currentColor;
    }
    .sec-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(1.5rem,2.8vw,2.3rem);
      color: var(--ink); line-height: 1.1;
      font-weight: 400; margin: 0;
    }
    .sec-title em { font-style: italic; color: var(--pool); }
    .see-all {
      font-size: .75rem; color: var(--mist);
      text-decoration: none; transition: color .2s;
    }
    .see-all:hover { color: var(--pool); }
    .listings-loader {
      display: flex; justify-content: center; padding: 3rem;
    }
    .spin {
      width: 36px; height: 36px;
      border: 3px solid rgba(26,127,160,.15);
      border-top-color: var(--pool);
      border-radius: 50%;
      animation: spin .7s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .listings-empty {
      grid-column: 1/-1; text-align: center;
      padding: 4rem 0; color: var(--mist);
    }
    .listings-empty span { font-size: 2.5rem; display: block; margin-bottom: .6rem; }
    .listings-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(265px,1fr));
      gap: 1.2rem;
    }
    @media(max-width:480px) { .listings-grid { grid-template-columns: 1fr; } }

    /* ══ BIEN CARD ══ */
    .bcard {
      background: #fff;
      border-radius: 16px;
      border: 1px solid var(--border);
      overflow: hidden; cursor: pointer;
      transition: all .3s ease;
      box-shadow: 0 2px 12px rgba(12,31,40,.05);
    }
    .bcard:hover {
      transform: translateY(-6px);
      box-shadow: 0 20px 50px rgba(12,31,40,.13);
      border-color: transparent;
    }
    .bcard__img {
      height: 205px; position: relative;
      overflow: hidden; background: #eddcc8;
    }
    .bcard__img img {
      width: 100%; height: 100%; object-fit: cover;
      transition: transform .6s;
    }
    .bcard:hover .bcard__img img { transform: scale(1.07); }
    .bcard__nimg {
      width: 100%; height: 100%;
      display: flex; align-items: center;
      justify-content: center; font-size: 3rem;
    }
    .bcard__badge {
      position: absolute; top: .7rem; left: .7rem;
      padding: .22rem .7rem; border-radius: 40px;
      font-size: .57rem; font-weight: 800;
      letter-spacing: .06em; text-transform: uppercase; z-index: 2;
    }
    .bcard__badge.hot { background: var(--pool); color: #fff; }
    .bcard__badge.ok  { background: #2d8a52; color: #fff; }
    .bcard__pool {
      position: absolute; bottom: .7rem; right: .7rem;
      background: rgba(7,34,46,.72); backdrop-filter: blur(8px);
      color: #fff; padding: .2rem .6rem;
      border-radius: 6px; font-size: .6rem; font-weight: 700; z-index: 2;
    }
    .bcard__stars {
      position: absolute; bottom: .7rem; left: .7rem;
      background: rgba(7,34,46,.72); backdrop-filter: blur(8px);
      color: #fff; padding: .2rem .6rem;
      border-radius: 6px; font-size: .65rem; font-weight: 700; z-index: 2;
    }
    .bcard__body { padding: .95rem 1.1rem 1.1rem; }
    .bcard__type {
      font-size: .56rem; font-weight: 800;
      letter-spacing: .1em; text-transform: uppercase;
      margin-bottom: .3rem;
    }
    .bcard__name {
      font-family: 'Playfair Display', serif;
      font-size: .98rem; color: var(--ink);
      margin-bottom: .2rem; line-height: 1.25; font-weight: 600;
    }
    .bcard__loc {
      font-size: .68rem; color: var(--mist); margin-bottom: .65rem;
    }
    .bcard__tags {
      display: flex; gap: .3rem; flex-wrap: wrap; margin-bottom: .75rem;
    }
    .bcard__tags span {
      font-size: .64rem; color: var(--mist);
      background: var(--sand); padding: 2px 8px; border-radius: 40px;
    }
    .bcard__foot {
      display: flex; align-items: center;
      justify-content: space-between;
      border-top: 1px solid var(--border); padding-top: .75rem;
    }
    .bcard__from {
      font-size: .54rem; text-transform: uppercase;
      letter-spacing: .07em; color: #9aacb4;
    }
    .bcard__price {
      font-family: 'Playfair Display', serif;
      font-size: 1.15rem; color: var(--pool);
      line-height: 1; font-weight: 700;
    }
    .bcard__price small {
      font-family: sans-serif; font-size: .63rem;
      color: var(--mist); font-weight: 400;
    }
    .bcard__btn {
      background: var(--pool); color: #fff;
      padding: .4rem .9rem; border-radius: 8px;
      border: none; font-weight: 700; font-size: .7rem;
      cursor: pointer; transition: all .2s;
    }
    .bcard__btn:hover {
      background: var(--sky); transform: translateY(-1px);
    }
  `]
})
export class HeroComponent implements OnInit, OnDestroy {

  featured: Bien[] = [];
  biens: Bien[] = [];
  loading = false;
  activeTab = 'vac';
  activeSlide = 0;
  isRtl = false;
  private slideTimer: any;
  private langSub: any;

  slides = [
    'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1800&q=80',
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1800&q=80',
    'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1800&q=80',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800&q=80',
  ];

  flags = [
    { code: 'tn', name: 'Tunisie' },
    { code: 'ly', name: 'Libye' },
    { code: 'dz', name: 'Algérie' },
    { code: 'fr', name: 'France' },
    { code: 'it', name: 'Italie' },
    { code: 'de', name: 'Allemagne' },
    { code: 'eu', name: 'Europe' },
  ];

  stats = [
    { val: '120+', lbl: 'stats.biens' },
    { val: '4.9★', lbl: 'stats.satisfaction' },
    { val: '3 min', lbl: 'stats.reponse' },
  ];

  tabs = [
    { key: 'vac',  label: 'search.tabs.vac',  count: 0 },
    { key: 'long', label: 'search.tabs.long', count: 0 },
    { key: 'com',  label: 'search.tabs.com',  count: 0 },
  ];

  filters = {
    zone: '', prixMax: '', piscine: '',
    typeBien: '', surface: '', duree: ''
  };

  constructor(
    private bienService: BienService,
    private langService: LangService,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.startSlideshow();
    this.loadCounts();
    this.loadBiens();
    this.langSub = this.langService.currentLang$.subscribe(lang => {
      this.isRtl = lang === 'ar';
      this.cdr.detectChanges();
    });
  }

  ngOnDestroy(): void {
    if (this.slideTimer) clearInterval(this.slideTimer);
    this.langSub?.unsubscribe();
  }

  startSlideshow(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.slideTimer = setInterval(() => {
      this.activeSlide = (this.activeSlide + 1) % this.slides.length;
      this.cdr.detectChanges();
    }, 5000);
  }

  goSlide(i: number): void {
    this.activeSlide = i;
    if (this.slideTimer) clearInterval(this.slideTimer);
    this.startSlideshow();
    this.cdr.detectChanges();
  }

  loadCounts(): void {
    ['VACANCES','LONG_SEJOUR','COMMERCIAL'].forEach((t, i) => {
      this.bienService.search({ typeLocation: t }).subscribe(b => {
        this.tabs[i].count = b.length;
        this.cdr.detectChanges();
      });
    });
  }

  loadBiens(): void {
    this.loading = true;
    this.bienService.getFeatured().subscribe({
      next: b => {
        this.featured = b;
        this.biens = b.slice(0, 4);
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.bienService.getAll().subscribe({
          next: b => {
            this.featured = b;
            this.biens = b.slice(0, 4);
            this.loading = false;
            this.cdr.detectChanges();
          },
          error: () => { this.loading = false; }
        });
      }
    });
  }

  scrollToSearch(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    document.getElementById('search-section')
      ?.scrollIntoView({ behavior: 'smooth' });
  }

  onTabChange(key: string): void {
    this.activeTab = key;
    this.filters = {
      zone:'', prixMax:'', piscine:'',
      typeBien:'', surface:'', duree:''
    };
    this.loading = true;
    const tabMap: Record<string,string> = {
      vac:'VACANCES', long:'LONG_SEJOUR', com:'COMMERCIAL'
    };
    this.bienService.search({ typeLocation: tabMap[key] }).subscribe({
      next: b => {
        this.biens = b; this.loading = false; this.cdr.detectChanges();
      },
      error: () => { this.loading = false; }
    });
  }

  doSearch(): void {
    const tabMap: Record<string,string> = {
      vac:'VACANCES', long:'LONG_SEJOUR', com:'COMMERCIAL'
    };
    const params: any = { typeLocation: tabMap[this.activeTab] };
    if (this.filters.zone)     params.zone     = this.filters.zone;
    if (this.filters.prixMax)  params.prixMax  = this.filters.prixMax;
    if (this.filters.piscine)  params.piscine  = this.filters.piscine;
    if (this.filters.typeBien) params.typeBien = this.filters.typeBien;

    this.loading = true;
    this.bienService.search(params).subscribe({
      next: b => {
        this.biens = b; this.loading = false; this.cdr.detectChanges();
      },
      error: () => { this.loading = false; }
    });
  }

  bookNow(b: Bien): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const msg = `Bonjour, intéressé(e) par : ${b.titre} — ${b.prix} TND`;
    window.open(`https://wa.me/21600000000?text=${encodeURIComponent(msg)}`, '_blank');
  }

  getTypeColor(type: string): string {
    const c: Record<string,string> = {
      VACANCES:'#1a7fa0', LONG_SEJOUR:'#2d8a52', COMMERCIAL:'#7a4d8a'
    };
    return c[type] || '#5a7a89';
  }

  getUnit(type: string): string {
    const u: Record<string,string> = {
      VACANCES:'listings.night',
      LONG_SEJOUR:'listings.month',
      COMMERCIAL:'listings.month'
    };
    return u[type] || 'listings.night';
  }
}