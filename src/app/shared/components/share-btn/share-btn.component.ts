import { Component, Input, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-share-btn',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="share">
      <button class="share__toggle" (click)="toggleMenu()">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="2"
             stroke-linecap="round" stroke-linejoin="round">
          <circle cx="18" cy="5" r="3"/>
          <circle cx="6" cy="12" r="3"/>
          <circle cx="18" cy="19" r="3"/>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
        </svg>
        Partager
      </button>

      <div class="share__menu" [class.open]="menuOpen">

        <a class="share__item share__wa" [href]="waUrl" target="_blank"
           (click)="closeMenu()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          WhatsApp
        </a>

        <a class="share__item share__fb" [href]="fbUrl" target="_blank"
           (click)="closeMenu()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
          </svg>
          Facebook
        </a>

        <a class="share__item share__tw" [href]="twUrl" target="_blank"
           (click)="closeMenu()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
          </svg>
          Twitter / X
        </a>

        <button class="share__item share__copy" (click)="copyLink()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
            <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
          </svg>
          {{ copied ? '✅ Copié !' : 'Copier le lien' }}
        </button>

      </div>
    </div>
  `,
  styles: [`
    .share { position: relative; }

    .share__toggle {
      display: flex; align-items: center; gap: .5rem;
      background: #f5ede0; color: #5a7a89;
      border: 1px solid rgba(12,31,40,.1);
      padding: .45rem .9rem; border-radius: 8px;
      font-size: .76rem; font-weight: 600;
      cursor: pointer; transition: all .2s;
      &:hover { background: #e8f4f9; color: #1a7fa0; border-color: #1a7fa0; }
    }

    .share__menu {
      position: absolute; bottom: calc(100% + .5rem);
      right: 0; z-index: 100;
      background: #fff; border-radius: 14px;
      border: 1px solid rgba(12,31,40,.1);
      padding: .5rem;
      box-shadow: 0 8px 32px rgba(12,31,40,.15);
      min-width: 160px;
      opacity: 0; pointer-events: none;
      transform: translateY(8px);
      transition: all .22s cubic-bezier(.4,0,.2,1);

      &.open {
        opacity: 1; pointer-events: all;
        transform: translateY(0);
      }
    }

    .share__item {
      display: flex; align-items: center; gap: .6rem;
      padding: .55rem .8rem; border-radius: 8px;
      font-size: .78rem; font-weight: 500;
      text-decoration: none; color: #0c1f28;
      border: none; background: none; width: 100%;
      cursor: pointer; transition: background .15s;
      &:hover { background: #f5ede0; }
    }

    .share__wa  { color: #25d366; }
    .share__fb  { color: #1877f2; }
    .share__tw  { color: #1da1f2; }
    .share__copy { color: #5a7a89; }
  `]
})
export class ShareBtnComponent {

  @Input() titre = '';
  @Input() prix = '';
  @Input() bienId = 0;

  menuOpen = false;
  copied = false;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  get currentUrl(): string {
    if (!isPlatformBrowser(this.platformId)) return '';
    return window.location.href;
  }

  get msg(): string {
    return `🏠 ${this.titre} — ${this.prix} TND | Ben Salah Services Djerba`;
  }

  get waUrl(): string {
    return `https://wa.me/?text=${encodeURIComponent(this.msg + '\n' + this.currentUrl)}`;
  }

  get fbUrl(): string {
    return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(this.currentUrl)}`;
  }

  get twUrl(): string {
    return `https://twitter.com/intent/tweet?text=${encodeURIComponent(this.msg)}&url=${encodeURIComponent(this.currentUrl)}`;
  }

  toggleMenu(): void { this.menuOpen = !this.menuOpen; }
  closeMenu(): void { this.menuOpen = false; }

  copyLink(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    navigator.clipboard.writeText(this.currentUrl).then(() => {
      this.copied = true;
      setTimeout(() => { this.copied = false; }, 2000);
    });
    this.closeMenu();
  }
}