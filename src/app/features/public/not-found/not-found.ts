import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../../shared/components/navbar/navbar';
import { WaFabComponent } from '../../../shared/components/wa-fab/wa-fab';
 
@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterModule, NavbarComponent, WaFabComponent],
  template: `
  <app-navbar></app-navbar>

  <div class="nf">
    <div class="nf__inner">

      <!-- Illustration -->
      <div class="nf__illo">
        <div class="nf__num">404</div>
        <div class="nf__wave">
          <svg viewBox="0 0 400 80" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,40 C100,80 200,0 300,40 C350,60 380,20 400,40
                     L400,80 L0,80 Z"
                  fill="rgba(91,200,232,.12)"/>
            <path d="M0,50 C80,20 160,70 240,40 C320,10 370,60 400,50
                     L400,80 L0,80 Z"
                  fill="rgba(26,127,160,.1)"/>
          </svg>
        </div>
        <div class="nf__icons">
          <span class="nf__icon nf__icon--1">🏠</span>
          <span class="nf__icon nf__icon--2">🏊</span>
          <span class="nf__icon nf__icon--3">🌊</span>
          <span class="nf__icon nf__icon--4">☀️</span>
        </div>
      </div>

      <!-- Text -->
      <h1 class="nf__title">Page introuvable</h1>
      <p class="nf__sub">
        Cette page n'existe pas ou a été déplacée.<br>
        Revenez à l'accueil pour trouver votre villa de rêve à Djerba.
      </p>

      <!-- Actions -->
      <div class="nf__actions">
        <a routerLink="/" class="nf__btn-main">
          🏖 Retour à l'accueil
        </a>
        <a routerLink="/biens" class="nf__btn-ghost">
          Voir nos biens →
        </a>
        <a href="https://wa.me/21600000000"
           target="_blank" class="nf__btn-wa">
          💬 WhatsApp
        </a>
      </div>

      <!-- Quick links -->
      <div class="nf__links">
        <span>Liens rapides :</span>
        <a routerLink="/biens">Villas & Piscines</a>
        <a routerLink="/biens">Long séjour</a>
        <a routerLink="/contact">Contact</a>
      </div>

    </div>
  </div>

  <app-wa-fab></app-wa-fab>
  `,
  styles: [`
    .nf {
      min-height: 100vh;
      background: linear-gradient(135deg, #0b3d52 0%, #0d4f69 50%, #1a7fa0 100%);
      display: flex; align-items: center; justify-content: center;
      padding: 5rem 4vw 4rem;
      overflow: hidden; position: relative;
    }

    .nf__inner {
      max-width: 600px; width: 100%;
      text-align: center; position: relative; z-index: 2;
    }

    /* Illustration */
    .nf__illo { position: relative; margin-bottom: 1.5rem; }

    .nf__num {
      font-family: 'Playfair Display', serif;
      font-size: clamp(7rem, 20vw, 14rem);
      font-weight: 700; line-height: 1;
      color: rgba(255,255,255,.06);
      letter-spacing: -.05em;
      position: relative; z-index: 1;
      user-select: none;
    }

    .nf__wave {
      position: absolute; bottom: 0; left: 0; right: 0;
      line-height: 0;
      svg { width: 100%; }
    }

    /* Floating icons */
    .nf__icons { position: absolute; inset: 0; pointer-events: none; }

    .nf__icon {
      position: absolute;
      font-size: 2rem;
      animation: float 6s ease-in-out infinite;
    }
    .nf__icon--1 { top: 10%; left: 5%;  animation-delay: 0s;    font-size: 2.5rem; }
    .nf__icon--2 { top: 20%; right: 8%; animation-delay: 1.5s;  font-size: 2rem; }
    .nf__icon--3 { bottom: 25%; left: 10%; animation-delay: 3s; font-size: 1.8rem; }
    .nf__icon--4 { bottom: 30%; right: 5%; animation-delay: 4.5s; font-size: 2.2rem; }

    @keyframes float {
      0%,100% { transform: translateY(0) rotate(0deg); }
      33%      { transform: translateY(-12px) rotate(5deg); }
      66%      { transform: translateY(6px) rotate(-3deg); }
    }

    /* Text */
    .nf__title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(1.8rem, 4vw, 2.8rem);
      color: #fff; font-weight: 400;
      margin: 0 0 1rem; line-height: 1.1;
    }

    .nf__sub {
      font-size: clamp(.85rem, 1vw, 1rem);
      color: rgba(255,255,255,.55);
      line-height: 1.8; margin: 0 0 2.5rem;
    }

    /* Actions */
    .nf__actions {
      display: flex; gap: .75rem;
      justify-content: center; flex-wrap: wrap;
      margin-bottom: 2rem;
    }

    .nf__btn-main {
      background: linear-gradient(135deg, #f0bc55, #e8a830);
      color: #0b3d52; text-decoration: none;
      padding: .85rem 1.8rem; border-radius: 10px;
      font-weight: 800; font-size: .88rem;
      transition: all .25s;
      box-shadow: 0 6px 20px rgba(240,188,85,.35);
    }
    .nf__btn-main:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 28px rgba(240,188,85,.5);
      color: #0b3d52;
    }

    .nf__btn-ghost {
      color: rgba(255,255,255,.8); text-decoration: none;
      padding: .85rem 1.8rem; border-radius: 10px;
      border: 1.5px solid rgba(255,255,255,.2);
      font-weight: 500; font-size: .88rem;
      transition: all .2s;
    }
    .nf__btn-ghost:hover {
      color: #fff; border-color: rgba(255,255,255,.6);
      background: rgba(255,255,255,.06);
    }

    .nf__btn-wa {
      background: #25d366; color: #fff;
      text-decoration: none;
      padding: .85rem 1.8rem; border-radius: 10px;
      font-weight: 700; font-size: .88rem;
      transition: all .2s;
      box-shadow: 0 4px 16px rgba(37,211,102,.3);
    }
    .nf__btn-wa:hover {
      background: #1eba57; color: #fff;
      transform: translateY(-2px);
    }

    /* Quick links */
    .nf__links {
      display: flex; align-items: center;
      gap: .75rem; justify-content: center;
      flex-wrap: wrap;
      font-size: .76rem;

      span { color: rgba(255,255,255,.3); }

      a {
        color: rgba(255,255,255,.55);
        text-decoration: none;
        transition: color .2s;
        padding: .2rem .6rem;
        border-radius: 40px;
        border: 1px solid rgba(255,255,255,.1);
        &:hover { color: #5bc8e8; border-color: #5bc8e8; }
      }
    }
  `]
})
export class NotFoundComponent {}