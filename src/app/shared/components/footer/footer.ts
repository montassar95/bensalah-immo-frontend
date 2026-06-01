import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule],
  template: `
    <footer class="bs-footer">
      <div class="bs-footer__inner">

        <div class="bs-footer__grid">

          <!-- Brand -->
          <div class="bs-footer__brand">
            <div class="bs-footer__logo">
              <div class="bs-footer__logo-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"
                        stroke="#fff" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round"/>
                  <polyline points="9 22 9 12 15 12 15 22"
                            stroke="#fff" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span>Ben Salah Services</span>
            </div>
            <p class="bs-footer__desc">
              {{ 'footer.desc' | translate }}
            </p>
            <div class="bs-footer__flags">
              <span *ngFor="let f of flags">{{ f }}</span>
            </div>
            <div class="bs-footer__socials">
              <a href="#" class="bs-footer__soc">f</a>
              <a href="#" class="bs-footer__soc">in</a>
              <a href="#" class="bs-footer__soc">ig</a>
              <a href="https://youtube.com" target="_blank"
                 class="bs-footer__soc">yt</a>
            </div>
          </div>

          <!-- Liens biens -->
          <div class="bs-footer__col">
            <h4 class="bs-footer__col-title">
              {{ 'footer.biens' | translate }}
            </h4>
            <ul>
              <li><a routerLink="/biens">{{ 'footer.links.villas' | translate }}</a></li>
              <li><a routerLink="/biens">{{ 'footer.links.appts' | translate }}</a></li>
              <li><a routerLink="/biens">{{ 'footer.links.long' | translate }}</a></li>
              <li><a routerLink="/biens">{{ 'footer.links.com' | translate }}</a></li>
            </ul>
          </div>

          <!-- Contact -->
          <div class="bs-footer__col">
            <h4 class="bs-footer__col-title">
              {{ 'footer.contact' | translate }}
            </h4>
            <ul>
              <li>
                <a href="https://wa.me/21600000000" target="_blank">
                  💬 WhatsApp 24/7
                </a>
              </li>
              <li>
                <a href="mailto:info@bensalahimmo.tn">
                  info@bensalahimmo.tn
                </a>
              </li>
              <li><span>📍 Djerba, Tunisie</span></li>
              <li><span>🕐 Ouvert 7j/7</span></li>
            </ul>
          </div>

        </div>

        <!-- Bottom -->
        <div class="bs-footer__bottom">
          <p>{{ 'footer.rights' | translate }}</p>
          <div class="bs-footer__bottom-links">
            <a href="#">Conditions</a>
            <a href="#">Confidentialité</a>
            <a routerLink="/admin/login">Admin</a>
          </div>
        </div>

      </div>
    </footer>
  `,
  styles: [`
    .bs-footer {
      background: #0c1f28;
      padding: clamp(3rem,6vw,5rem) 4vw 2rem;
    }
    .bs-footer__inner {
      max-width: 1320px;
      margin: 0 auto;
    }
    .bs-footer__grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr;
      gap: 3rem;
      margin-bottom: 3rem;
    }
    @media(max-width:768px) {
      .bs-footer__grid {
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
      }
    }
    @media(max-width:480px) {
      .bs-footer__grid { grid-template-columns: 1fr; }
    }
    .bs-footer__logo {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 1rem;
    }
    .bs-footer__logo-icon {
      width: 32px;
      height: 32px;
      background: linear-gradient(135deg,#1a7fa0,#5bc8e8);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .bs-footer__logo span {
      font-family: 'Playfair Display', serif;
      font-size: 1.15rem;
      color: #fff;
      font-weight: 400;
    }
    .bs-footer__desc {
      font-size: .76rem;
      color: rgba(255,255,255,.28);
      line-height: 1.8;
      max-width: 240px;
      margin-bottom: 1rem;
    }
    .bs-footer__flags {
      display: flex;
      gap: .4rem;
      flex-wrap: wrap;
      margin-bottom: 1rem;
    }
    .bs-footer__flags span {
      font-size: 1rem;
      opacity: .5;
      cursor: default;
      transition: opacity .2s;
    }
    .bs-footer__flags span:hover { opacity: 1; }
    .bs-footer__socials {
      display: flex;
      gap: .4rem;
    }
    .bs-footer__soc {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 1px solid rgba(255,255,255,.1);
      display: flex;
      align-items: center;
      justify-content: center;
      color: rgba(255,255,255,.3);
      font-size: .65rem;
      font-weight: 800;
      text-decoration: none;
      text-transform: uppercase;
      transition: all .2s;
    }
    .bs-footer__soc:hover {
      border-color: #1a7fa0;
      color: #5bc8e8;
    }
    .bs-footer__col-title {
      font-size: .58rem;
      font-weight: 800;
      letter-spacing: .15em;
      text-transform: uppercase;
      color: rgba(255,255,255,.2);
      margin-bottom: 1.2rem;
    }
    .bs-footer__col ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .bs-footer__col li {
      margin-bottom: .6rem;
    }
    .bs-footer__col a,
    .bs-footer__col span {
      color: rgba(255,255,255,.38);
      font-size: .76rem;
      text-decoration: none;
      transition: color .2s;
    }
    .bs-footer__col a:hover { color: #5bc8e8; }
    .bs-footer__bottom {
      border-top: 1px solid rgba(255,255,255,.06);
      padding-top: 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .bs-footer__bottom p {
      color: rgba(255,255,255,.18);
      font-size: .7rem;
      margin: 0;
    }
    .bs-footer__bottom-links {
      display: flex;
      gap: 1.2rem;
    }
    .bs-footer__bottom-links a {
      color: rgba(255,255,255,.18);
      font-size: .7rem;
      text-decoration: none;
      transition: color .2s;
    }
    .bs-footer__bottom-links a:hover { color: #5bc8e8; }
  `]
})
export class FooterComponent {
  flags = ['🇹🇳','🇱🇾','🇩🇿','🇫🇷','🇮🇹','🇩🇪','🇪🇺'];
}
