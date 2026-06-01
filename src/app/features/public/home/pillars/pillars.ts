import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-pillars',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  template: `
  <div class="pillars">
    <div class="pillars__inner">
      <div class="pillar" *ngFor="let p of pillars">
        <div class="pillar__num">{{ p.num }}</div>
        <div class="pillar__ico">{{ p.ico }}</div>
        <h3 class="pillar__title">{{ p.titleKey | translate }}</h3>
        <p class="pillar__desc">{{ p.descKey | translate }}</p>
      </div>
    </div>
  </div>
  `,
  styles: [`
    .pillars {
      background: linear-gradient(135deg,#0b3d52 0%,#0d4f69 40%,#1a7fa0 100%);
      position: relative; overflow: hidden;
    }
    .pillars::before {
      content: '';
      position: absolute; inset: 0;
      background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E");
    }
    .pillars__inner {
      max-width: 1320px; margin: 0 auto;
      padding: clamp(3rem,6vw,5rem) 4vw;
      display: grid;
      grid-template-columns: repeat(3,1fr);
      position: relative; z-index: 1;
    }
    @media(max-width:700px) {
      .pillars__inner { grid-template-columns: 1fr; }
    }
    .pillar {
      padding: clamp(1.5rem,3vw,2.5rem);
      position: relative;
    }
    .pillar + .pillar::before {
      content: '';
      position: absolute; left: 0; top: 20%; bottom: 20%;
      width: 1px; background: rgba(255,255,255,.1);
    }
    @media(max-width:700px) {
      .pillar + .pillar::before {
        top: 0; bottom: auto;
        left: 0; right: 0;
        width: auto; height: 1px;
      }
    }
    .pillar__num {
      font-family: 'Playfair Display', serif;
      font-size: 3.5rem;
      color: rgba(255,255,255,.05);
      line-height: 1; margin-bottom: .4rem;
      font-weight: 700;
    }
    .pillar__ico { font-size: 1.6rem; margin-bottom: .8rem; }
    .pillar__title {
      font-family: 'Playfair Display', serif;
      font-size: 1.4rem; color: #fff;
      margin-bottom: .5rem; font-weight: 400;
    }
    .pillar__desc {
      font-size: .78rem;
      color: rgba(255,255,255,.42);
      line-height: 1.8; max-width: 220px;
      margin: 0;
    }
  `]
})
export class PillarsComponent {
  pillars = [
    { num:'01', ico:'🏆', titleKey:'pillars.p1title', descKey:'pillars.p1desc' },
    { num:'02', ico:'🌍', titleKey:'pillars.p2title', descKey:'pillars.p2desc' },
    { num:'03', ico:'⚡', titleKey:'pillars.p3title', descKey:'pillars.p3desc' },
  ];
}