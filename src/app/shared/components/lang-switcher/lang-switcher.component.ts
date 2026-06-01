import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LangService } from '../../../core/services/lang.service';

@Component({
  selector: 'app-lang-switcher',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="d-flex align-items-center"
         style="background:rgba(255,255,255,.1);
                border-radius:40px;padding:3px;gap:1px;">
      <button *ngFor="let l of langs"
              (click)="setLang(l.code)"
              style="padding:3px 9px;border-radius:40px;border:none;
                     font-size:.67rem;font-weight:700;
                     letter-spacing:.04em;transition:all .18s;
                     cursor:pointer;"
              [style.background]="current === l.code ?
                '#fff' : 'transparent'"
              [style.color]="current === l.code ?
                '#0b3d52' : 'rgba(255,255,255,.5)'">
        {{ l.label }}
      </button>
    </div>
  `
})
export class LangSwitcher {

  langs = [
    { code: 'fr', label: 'FR' },
    { code: 'en', label: 'EN' },
    { code: 'ar', label: 'ع' },
  ];

  get current(): string {
    return this.langService.getLang();
  }

  constructor(private langService: LangService) {}

  setLang(code: string): void {
    this.langService.setLang(code);
  }
}