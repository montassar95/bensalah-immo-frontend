import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
 import { ContactService } from '../../../core/services/contact.service';
import { FooterComponent } from '../../../shared/components/footer/footer';
import { NavbarComponent } from '../../../shared/components/navbar/navbar';
import { WaFabComponent } from '../../../shared/components/wa-fab/wa-fab';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    CommonModule, FormsModule, TranslateModule,
    NavbarComponent, FooterComponent, WaFabComponent
  ],
  template: `
  <app-navbar></app-navbar>

  <!-- Header -->
  <div class="contact-header">
    <div class="contact-header__inner">
      <div class="eyebrow">{{ 'contact.eyebrow' | translate }}</div>
      <h1 class="contact-header__title">
        {{ 'contact.title' | translate }}
        <em>{{ 'contact.titleEm' | translate }}</em>
      </h1>
      <p class="contact-header__sub">{{ 'contact.sub' | translate }}</p>
    </div>
  </div>

  <!-- Content -->
  <div class="contact-body">
    <div class="contact-body__inner">

      <!-- Left — Info -->
      <div class="contact-info">

        <!-- Cards info -->
        <div class="contact-card" *ngFor="let c of infos">
          <div class="contact-card__ico">{{ c.ico }}</div>
          <div>
            <div class="contact-card__title">{{ c.title }}</div>
            <div class="contact-card__val">{{ c.val }}</div>
          </div>
        </div>

        <!-- WA CTA -->
        <a href="https://wa.me/21600000000"
           target="_blank"
           class="contact-wa">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          {{ 'contact.wa' | translate }}
          <span class="contact-wa__badge">Réponse &lt; 3 min</span>
        </a>

        <!-- Map placeholder -->
        <div class="contact-map">
          <div class="contact-map__inner">
            <span>📍</span>
            <p>Djerba, Tunisie</p>
            <small>Ben Salah Services</small>
          </div>
        </div>

      </div>

      <!-- Right — Form -->
      <div class="contact-form-wrap">

        <div *ngIf="success" class="contact-success">
          <span>✅</span>
          <h3>{{ 'contact.success' | translate }}</h3>
        </div>

        <form *ngIf="!success" class="contact-form">

          <div class="cf-row">
            <div class="cf-field">
              <label>{{ 'contact.nom' | translate }}</label>
              <input type="text"
                     [(ngModel)]="form.nom"
                     name="nom"
                     [class.error]="submitted && !form.nom"
                     placeholder="Votre nom complet">
            </div>
            <div class="cf-field">
              <label>{{ 'contact.email' | translate }}</label>
              <input type="email"
                     [(ngModel)]="form.email"
                     name="email"
                     [class.error]="submitted && !form.email"
                     placeholder="email@exemple.com">
            </div>
          </div>

          <div class="cf-row">
            <div class="cf-field">
              <label>{{ 'contact.telephone' | translate }}</label>
              <input type="tel"
                     [(ngModel)]="form.telephone"
                     name="telephone"
                     placeholder="+216 XX XXX XXX">
            </div>
            <div class="cf-field">
              <label>{{ 'contact.pays' | translate }}</label>
              <select [(ngModel)]="form.pays" name="pays">
                <option value="">--</option>
                <option value="Tunisie">🇹🇳 Tunisie</option>
                <option value="Libye">🇱🇾 Libye</option>
                <option value="Algérie">🇩🇿 Algérie</option>
                <option value="France">🇫🇷 France</option>
                <option value="Italie">🇮🇹 Italie</option>
                <option value="Allemagne">🇩🇪 Allemagne</option>
                <option value="Autre">🌍 Autre</option>
              </select>
            </div>
          </div>

          <div class="cf-field">
            <label>{{ 'contact.sujet' | translate }}</label>
            <select [(ngModel)]="form.sujet" name="sujet">
              <option value="">-- Choisir --</option>
              <option value="Réservation villa">🏊 Réservation villa</option>
              <option value="Location longue durée">🏠 Location longue durée</option>
              <option value="Local commercial">🏢 Local commercial</option>
              <option value="Information générale">💬 Information générale</option>
              <option value="Autre">📋 Autre</option>
            </select>
          </div>

          <div class="cf-field">
            <label>{{ 'contact.message' | translate }}</label>
            <textarea [(ngModel)]="form.message"
                      name="message"
                      rows="5"
                      [class.error]="submitted && !form.message"
                      placeholder="Décrivez votre besoin...">
            </textarea>
          </div>

          <!-- Error -->
          <div *ngIf="error" class="cf-error">
            ⚠️ {{ 'contact.error' | translate }}
          </div>

          <button type="button"
                  class="cf-submit"
                  (click)="send()"
                  [disabled]="sending">
            <span *ngIf="sending" class="cf-spinner"></span>
            {{ sending
              ? ('contact.sending' | translate)
              : ('contact.submit' | translate) }}
          </button>

        </form>
      </div>

    </div>
  </div>

  <app-footer></app-footer>
  <app-wa-fab></app-wa-fab>
  `,
  styles: [`
    /* Header */
    .contact-header {
      background: linear-gradient(135deg,#0b3d52,#1a7fa0);
      padding: calc(64px + 3rem) 4vw 3rem;
    }
    .contact-header__inner {
      max-width: 1320px; margin: 0 auto;
    }
    .eyebrow {
      font-size: .62rem; font-weight: 700;
      letter-spacing: .18em; text-transform: uppercase;
      color: #5bc8e8; margin-bottom: .6rem;
      display: flex; align-items: center; gap: 7px;
    }
    .eyebrow::before {
      content: ''; width: 18px; height: 1px;
      background: currentColor;
    }
    .contact-header__title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(2rem,4vw,3rem);
      color: #fff; font-weight: 400;
      margin: 0 0 .5rem; line-height: 1.1;
    }
    .contact-header__title em {
      font-style: italic; color: #f0bc55;
    }
    .contact-header__sub {
      color: rgba(255,255,255,.5);
      font-size: .88rem; max-width: 500px;
      line-height: 1.7; margin: 0;
    }

    /* Body */
    .contact-body {
      background: #f5ede0;
      padding: 3rem 4vw clamp(3rem,6vw,5rem);
    }
    .contact-body__inner {
      max-width: 1320px; margin: 0 auto;
      display: grid;
      grid-template-columns: 340px 1fr;
      gap: 2.5rem; align-items: start;
    }
    @media(max-width:900px) {
      .contact-body__inner { grid-template-columns: 1fr; }
    }

    /* Info cards */
    .contact-info {
      display: flex; flex-direction: column; gap: 1rem;
    }
    .contact-card {
      background: #fdfaf5;
      border-radius: 14px;
      border: 1px solid rgba(12,31,40,.09);
      padding: 1.2rem;
      display: flex; align-items: center; gap: 1rem;
      transition: all .2s;
    }
    .contact-card:hover {
      box-shadow: 0 4px 20px rgba(12,31,40,.1);
      transform: translateY(-2px);
    }
    .contact-card__ico {
      font-size: 1.5rem; flex-shrink: 0;
      width: 44px; height: 44px;
      background: #e8f4f9; border-radius: 10px;
      display: flex; align-items: center;
      justify-content: center;
    }
    .contact-card__title {
      font-size: .65rem; font-weight: 700;
      letter-spacing: .08em; text-transform: uppercase;
      color: #5a7a89; margin-bottom: .2rem;
    }
    .contact-card__val {
      font-size: .85rem; color: #0c1f28; font-weight: 500;
    }
    .contact-wa {
      background: #25d366; color: #fff;
      padding: 1rem 1.5rem; border-radius: 14px;
      font-weight: 700; font-size: .85rem;
      text-decoration: none;
      display: flex; align-items: center; gap: .75rem;
      transition: all .2s;
      box-shadow: 0 4px 16px rgba(37,211,102,.3);
      position: relative;
    }
    .contact-wa:hover {
      background: #1eba57; color: #fff;
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(37,211,102,.4);
    }
    .contact-wa__badge {
      margin-left: auto;
      background: rgba(255,255,255,.2);
      padding: .2rem .6rem; border-radius: 40px;
      font-size: .62rem; font-weight: 600;
    }
    .contact-map {
      background: linear-gradient(135deg,#0b3d52,#1a7fa0);
      border-radius: 14px; overflow: hidden;
      height: 180px;
      display: flex; align-items: center;
      justify-content: center;
    }
    .contact-map__inner {
      text-align: center; color: rgba(255,255,255,.8);
    }
    .contact-map__inner span { font-size: 2.5rem; display: block; }
    .contact-map__inner p {
      font-family: 'Playfair Display', serif;
      font-size: 1.1rem; margin: .3rem 0 0;
    }
    .contact-map__inner small {
      font-size: .72rem; color: rgba(255,255,255,.5);
    }

    /* Form */
    .contact-form-wrap {
      background: #fdfaf5;
      border-radius: 20px;
      border: 1px solid rgba(12,31,40,.09);
      padding: 2rem;
      box-shadow: 0 4px 24px rgba(12,31,40,.08);
    }
    .contact-success {
      text-align: center; padding: 3rem;
    }
    .contact-success span { font-size: 3rem; display: block; margin-bottom: 1rem; }
    .contact-success h3 {
      font-family: 'Playfair Display', serif;
      color: #0b3d52; font-size: 1.3rem;
    }
    .contact-form {
      display: flex; flex-direction: column; gap: 1rem;
    }
    .cf-row {
      display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;
    }
    @media(max-width:600px) { .cf-row { grid-template-columns: 1fr; } }
    .cf-field { display: flex; flex-direction: column; gap: 5px; }
    .cf-field label {
      font-size: .6rem; font-weight: 700;
      letter-spacing: .1em; text-transform: uppercase;
      color: #5a7a89;
    }
    .cf-field input,
    .cf-field select,
    .cf-field textarea {
      padding: .7rem .9rem;
      border: 1.5px solid rgba(12,31,40,.12);
      border-radius: 10px;
      font-size: .85rem; color: #0c1f28;
      background: #f5ede0; outline: none;
      transition: border-color .18s;
      font-family: inherit;
    }
    .cf-field input:focus,
    .cf-field select:focus,
    .cf-field textarea:focus {
      border-color: #1a7fa0;
      background: #fff;
      box-shadow: 0 0 0 3px rgba(26,127,160,.1);
    }
    .cf-field input.error,
    .cf-field textarea.error { border-color: #c0392b; }
    .cf-field textarea { resize: vertical; min-height: 120px; }
    .cf-error {
      background: #fde8e8; color: #c0392b;
      padding: .75rem 1rem; border-radius: 8px;
      font-size: .82rem;
    }
    .cf-submit {
      background: linear-gradient(135deg,#1a7fa0,#0b3d52);
      color: #fff; border: none;
      padding: .9rem; border-radius: 10px;
      font-weight: 700; font-size: .88rem;
      cursor: pointer; transition: all .2s;
      display: flex; align-items: center;
      justify-content: center; gap: .5rem;
      margin-top: .5rem;
    }
    .cf-submit:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 6px 20px rgba(26,127,160,.4);
    }
    .cf-submit:disabled { opacity: .7; cursor: not-allowed; }
    .cf-spinner {
      width: 14px; height: 14px;
      border: 2px solid rgba(255,255,255,.4);
      border-top-color: #fff; border-radius: 50%;
      animation: spin .6s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class Contact  {

  form = {
    nom: '', email: '', telephone: '',
    pays: '', sujet: '', message: ''
  };

  sending = false;
  success = false;
  error = false;
  submitted = false;

  infos = [
    { ico: '💬', title: 'WhatsApp', val: '+216 00 000 000' },
    { ico: '✉️', title: 'Email', val: 'info@bensalahimmo.tn' },
    { ico: '📍', title: 'Adresse', val: 'Djerba, Tunisie' },
    { ico: '🕐', title: 'Horaires', val: 'Ouvert 7j/7' },
  ];

  constructor(private contactService: ContactService) {}

  send(): void {
    this.submitted = true;
    if (!this.form.nom || !this.form.email || !this.form.message) return;

    this.sending = true;
    this.error = false;

    this.contactService.send(this.form).subscribe({
      next: () => {
        this.sending = false;
        this.success = true;
      },
      error: () => {
        this.sending = false;
        this.error = true;
      }
    });
  }
}