import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID, HostListener } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { LangService } from '../../../core/services/lang.service';
import { FavorisService } from '../../../core/services/favoris.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule],
  template: `
  <nav class="nav" [class.solid]="scrolled" [class.rtl]="isRtl">

    <div class="nav__inner">

      <!-- Logo -->
      <a routerLink="/" class="nav__logo">
        <div class="nav__logo-mark">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"
                  stroke="#fff" stroke-width="2.2"
                  stroke-linecap="round" stroke-linejoin="round"/>
            <polyline points="9 22 9 12 15 12 15 22"
                      stroke="#fff" stroke-width="2.2"
                      stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <span class="nav__logo-name">Ben Salah Services</span>
      </a>

      <!-- Links — desktop -->
      <div class="nav__links">
        <a routerLink="/"
           routerLinkActive="on"
           [routerLinkActiveOptions]="{exact:true}"
           class="nav__link">
          {{ 'nav.properties' | translate }}
        </a>
        <a routerLink="/biens"
           routerLinkActive="on"
           class="nav__link">
          {{ 'nav.properties' | translate }}
        </a>
        <a routerLink="/contact"
           routerLinkActive="on"
           class="nav__link">
          {{ 'nav.contact' | translate }}
        </a>
        <a routerLink="/favoris"
   routerLinkActive="on"
   class="nav__link nav__link--fav">
  ❤️
  <span class="nav__fav-count" *ngIf="favCount > 0">{{ favCount }}</span>
</a>
      </div>

      <!-- Right -->
      <div class="nav__right">

        <!-- Lang -->
        <div class="nav__lang">
          <button *ngFor="let l of langs"
                  (click)="setLang(l.code)"
                  [class.on]="currentLang === l.code"
                  class="nav__lang-btn">
            {{ l.label }}
          </button>
        </div>

        <!-- WA -->
        <a href="https://wa.me/21600000000"
           target="_blank"
           class="nav__wa">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          WhatsApp
        </a>

        <!-- Burger -->
        <button class="nav__burger"
                [class.open]="menuOpen"
                (click)="toggleMenu()">
          <span></span><span></span><span></span>
        </button>

      </div>
    </div>

    <!-- Mobile menu -->
    <div class="nav__mob" [class.open]="menuOpen">
      <a routerLink="/" (click)="closeMenu()" class="nav__mob-link">
        {{ 'nav.properties' | translate }}
      </a>
      <a routerLink="/biens" (click)="closeMenu()" class="nav__mob-link">
        {{ 'nav.properties' | translate }}
      </a>
      <a routerLink="/contact" (click)="closeMenu()" class="nav__mob-link">
        {{ 'nav.contact' | translate }}
      </a>
      <div class="nav__mob-lang">
        <button *ngFor="let l of langs"
                (click)="setLang(l.code); closeMenu()"
                [class.on]="currentLang === l.code">
          {{ l.label }}
        </button>
      </div>
      <a href="https://wa.me/21600000000"
         target="_blank" (click)="closeMenu()"
         class="nav__mob-wa">
        💬 WhatsApp
      </a>
    </div>

  </nav>
  `,
  styles: [`
    .nav {
      position: fixed; top: 0; left: 0; right: 0;
      z-index: 999; height: 60px;
      transition: all .35s cubic-bezier(.4,0,.2,1);
    }
    .nav.solid {
      background: rgba(8,28,40,.93);
      backdrop-filter: blur(28px);
      -webkit-backdrop-filter: blur(28px);
      box-shadow: 0 1px 0 rgba(255,255,255,.06),
                  0 8px 32px rgba(0,0,0,.2);
    }
    .nav__inner {
      height: 60px; max-width: 1320px;
      margin: 0 auto; padding: 0 5vw;
      display: flex; align-items: center; gap: 1.5rem;
      position: relative; z-index: 1;
    }
    /* Logo */
    .nav__logo {
      display: flex; align-items: center; gap: 9px;
      text-decoration: none; flex-shrink: 0;
    }
    .nav__logo-mark {
      width: 34px; height: 34px;
      background: linear-gradient(135deg,#1a7fa0,#5bc8e8);
      border-radius: 9px;
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
      box-shadow: 0 3px 12px rgba(26,127,160,.4);
    }
    .nav__logo-name {
      font-family: 'Playfair Display', serif;
      font-size: 1.05rem; color: #fff;
      font-weight: 600; letter-spacing: -.01em;
      white-space: nowrap;
    }
    /* Links */
    .nav__links {
      display: flex; gap: .15rem; margin: 0 auto;
    }
    .nav__link {
      padding: .38rem .85rem; font-size: .76rem;
      font-weight: 500; color: rgba(255,255,255,.45);
      border-radius: 40px; text-decoration: none;
      transition: all .2s;
    }
    .nav__link:hover { color: #fff; background: rgba(255,255,255,.07); }
    .nav__link.on { color: #fff; background: rgba(255,255,255,.09); }
    /* Right */
    .nav__right {
      display: flex; align-items: center;
      gap: .6rem; flex-shrink: 0;
    }
    /* Lang */
    .nav__lang {
      display: flex;
      background: rgba(255,255,255,.07);
      border: 1px solid rgba(255,255,255,.05);
      border-radius: 40px; padding: 3px; gap: 1px;
    }
    .nav__lang-btn {
      padding: 3px 9px; border-radius: 40px;
      border: none; background: transparent;
      font-size: .64rem; font-weight: 700;
      color: rgba(255,255,255,.4);
      cursor: pointer; transition: all .18s;
      letter-spacing: .04em;
    }
    .nav__lang-btn.on {
      background: #fff; color: #0b3d52;
      box-shadow: 0 1px 6px rgba(0,0,0,.15);
    }
    /* WA */
    .nav__wa {
      display: flex; align-items: center; gap: 5px;
      background: #25d366; color: #fff;
      padding: .38rem .95rem; border-radius: 40px;
      font-weight: 700; font-size: .7rem;
      text-decoration: none; white-space: nowrap;
      transition: all .2s;
    }
    .nav__wa:hover {
      background: #1eba57; color: #fff;
      transform: translateY(-1px);
      box-shadow: 0 5px 16px rgba(37,211,102,.4);
    }
    @media(max-width:720px) {
      .nav__wa { display: none; }
      .nav__links { display: none; }
    }
    /* Burger */
    .nav__burger {
      display: none; flex-direction: column; gap: 4px;
      padding: 7px; background: rgba(255,255,255,.07);
      border: 1px solid rgba(255,255,255,.09);
      border-radius: 8px; cursor: pointer;
    }
    @media(max-width:720px) { .nav__burger { display: flex; } }
    .nav__burger span {
      width: 16px; height: 2px; background: #fff;
      border-radius: 2px; display: block; transition: all .3s;
    }
    .nav__burger.open span:nth-child(1) {
      transform: rotate(45deg) translate(4px,4px);
    }
    .nav__burger.open span:nth-child(2) { opacity: 0; }
    .nav__burger.open span:nth-child(3) {
      transform: rotate(-45deg) translate(4px,-4px);
    }
    /* Mobile menu */
    .nav__mob {
      position: absolute; top: 60px; left: 0; right: 0;
      background: rgba(8,28,40,.97);
      backdrop-filter: blur(28px);
      padding: 1.5rem 5vw;
      display: flex; flex-direction: column; gap: .9rem;
      opacity: 0; pointer-events: none;
      transform: translateY(-8px);
      transition: all .28s cubic-bezier(.4,0,.2,1);
      border-bottom: 1px solid rgba(255,255,255,.05);
    }
    .nav__mob.open {
      opacity: 1; pointer-events: all;
      transform: translateY(0);
    }
    .nav__mob-link {
      font-family: 'Playfair Display', serif;
      font-size: 1.3rem; color: rgba(255,255,255,.7);
      text-decoration: none; transition: color .2s;
    }
    .nav__mob-link:hover { color: #5bc8e8; }
    .nav__mob-lang {
      display: flex; gap: .4rem; margin-top: .3rem;
    }
    .nav__mob-lang button {
      padding: .45rem 1.1rem; border-radius: 40px;
      border: 1px solid rgba(255,255,255,.12);
      font-weight: 700; font-size: .8rem;
      color: rgba(255,255,255,.45);
      background: rgba(255,255,255,.05);
      cursor: pointer; transition: all .2s;
    }
    .nav__mob-lang button.on {
      background: #5bc8e8; color: #0b3d52;
      border-color: #5bc8e8;
    }
    .nav__mob-wa {
      background: #25d366; color: #fff;
      padding: .8rem 1.5rem; border-radius: 40px;
      font-weight: 700; font-size: .88rem;
      text-decoration: none; text-align: center;
    }
    /* RTL */
    .nav.rtl .nav__inner { direction: rtl; }
    .nav__link--fav {
  position: relative;
  padding: .38rem .75rem;
}
.nav__fav-count {
  position: absolute; top: 0; right: 0;
  background: #e8a830; color: #0b3d52;
  width: 16px; height: 16px;
  border-radius: 50%;
  font-size: .52rem; font-weight: 800;
  display: flex; align-items: center; justify-content: center;
}
  `]
})
export class NavbarComponent implements OnInit, OnDestroy {

  scrolled = false;
  menuOpen = false;
  currentLang = 'fr';
  isRtl = false;
  private sub!: Subscription;

  langs = [
    { code: 'fr', label: 'FR' },
    { code: 'en', label: 'EN' },
    { code: 'ar', label: 'ع' },
  ];
favCount = 0;
private favSub!: Subscription;
  constructor(private favorisService: FavorisService,
    private langService: LangService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.sub = this.langService.currentLang$.subscribe(lang => {
      this.currentLang = lang;
      this.isRtl = lang === 'ar';
    });
    if (isPlatformBrowser(this.platformId)) {
      this.onScroll();
    }
    this.favSub = this.favorisService.getIds$().subscribe(ids => {
  this.favCount = ids.length;
});
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    this.favSub?.unsubscribe();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.scrolled = window.scrollY > 30;
    }
  }

  setLang(code: string): void { this.langService.setLang(code); }
  toggleMenu(): void { this.menuOpen = !this.menuOpen; }
  closeMenu(): void { this.menuOpen = false; }
}