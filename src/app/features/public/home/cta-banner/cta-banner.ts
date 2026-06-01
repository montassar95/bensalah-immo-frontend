import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-cta-banner',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule],
  template: `
  <section class="cta-section">
    <div class="cta-section__inner">
      <div class="cta-box">

        <!-- Déco -->
        <div class="cta-box__decoA"></div>
        <div class="cta-box__decoB"></div>

        <!-- Text -->
        <div class="cta-box__text">
          <div class="cta-box__eyebrow">
            {{ 'cta.eyebrow' | translate }}
          </div>
          <h2 class="cta-box__title">
            {{ 'cta.title1' | translate }}<br>
            <em>{{ 'cta.title2' | translate }}</em>
          </h2>
          <p class="cta-box__sub">{{ 'cta.sub' | translate }}</p>
        </div>

        <!-- Buttons -->
        <div class="cta-box__btns">
          <a href="https://wa.me/21600000000"
             target="_blank"
             class="cta-box__wa">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            {{ 'cta.wa' | translate }}
          </a>
          <a routerLink="/contact" class="cta-box__email">
            {{ 'cta.form' | translate }}
          </a>
        </div>

      </div>
    </div>
  </section>
  `,
  styles: [`
    .cta-section {
      background: #f5ede0;
      padding: 0 4vw clamp(3rem,6vw,5rem);
    }
    .cta-section__inner {
      max-width: 1320px; margin: 0 auto;
    }
    .cta-box {
      background: linear-gradient(135deg,#0b3d52 0%,#0d4f69 50%,#1a7fa0 100%);
      border-radius: 20px; overflow: hidden;
      padding: clamp(2rem,5vw,3.5rem);
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 2rem; align-items: center;
      position: relative;
    }
    @media(max-width:600px) {
      .cta-box { grid-template-columns: 1fr; }
    }
    .cta-box__decoA {
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 60% 80% at 20% 50%,
        rgba(91,200,232,.1) 0%, transparent 60%);
      pointer-events: none;
    }
    .cta-box__decoB {
      position: absolute;
      right: 5%; top: 50%;
      transform: translateY(-50%);
      font-size: clamp(5rem,12vw,10rem);
      opacity: .06; pointer-events: none;
      line-height: 1;
    }
    .cta-box__decoB::after { content: '🏖️'; }
    .cta-box__eyebrow {
      font-size: .6rem; font-weight: 700;
      letter-spacing: .18em; text-transform: uppercase;
      color: rgba(255,255,255,.38);
      margin-bottom: .7rem;
    }
    .cta-box__title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(1.6rem,3vw,2.3rem);
      color: #fff; line-height: 1.1;
      margin-bottom: .6rem; font-weight: 400;
      position: relative; z-index: 1;
    }
    .cta-box__title em {
      font-style: italic; color: #f0bc55;
    }
    .cta-box__sub {
      font-size: .83rem;
      color: rgba(255,255,255,.45);
      max-width: 380px;
      position: relative; z-index: 1;
      margin: 0;
    }
    .cta-box__btns {
      display: flex; flex-direction: column;
      gap: .6rem; flex-shrink: 0;
      position: relative; z-index: 1;
    }
    @media(max-width:600px) {
      .cta-box__btns { flex-direction: row; flex-wrap: wrap; }
    }
    .cta-box__wa {
      background: #25d366; color: #fff;
      padding: .9rem 1.8rem; border-radius: 8px;
      font-weight: 700; font-size: .82rem;
      display: flex; align-items: center; gap: 8px;
      text-decoration: none; white-space: nowrap;
      transition: all .22s;
      box-shadow: 0 4px 16px rgba(37,211,102,.3);
    }
    .cta-box__wa:hover {
      background: #1eba57;
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(37,211,102,.4);
      color: #fff;
    }
    .cta-box__email {
      background: rgba(255,255,255,.1);
      color: rgba(255,255,255,.8);
      border: 1px solid rgba(255,255,255,.2);
      padding: .9rem 1.8rem; border-radius: 8px;
      font-weight: 500; font-size: .82rem;
      text-decoration: none; text-align: center;
      transition: all .2s;
    }
    .cta-box__email:hover {
      border-color: rgba(255,255,255,.5);
      color: #fff;
    }
  `]
})
export class CtaBannerComponent {}