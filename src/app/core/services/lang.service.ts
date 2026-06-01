import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LangService {

  private langKey = 'bs_lang';
  currentLang$ = new BehaviorSubject<string>('fr');

  constructor(
    private translate: TranslateService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  init(): void {
    this.translate.addLangs(['fr', 'en', 'ar']);
    this.translate.setDefaultLang('fr');

    const saved = isPlatformBrowser(this.platformId)
      ? localStorage.getItem(this.langKey) || 'fr'
      : 'fr';

    this.setLang(saved);
  }

  setLang(lang: string): void {
    this.translate.use(lang);
    this.currentLang$.next(lang);

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.langKey, lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      document.body.style.fontFamily = lang === 'ar'
        ? "'Noto Serif Arabic', serif"
        : "'Plus Jakarta Sans', sans-serif";
    }
  }

  getLang(): string {
    return this.currentLang$.getValue();
  }

  isRtl(): boolean {
    return this.getLang() === 'ar';
  }
}