import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FavorisService {

  private key = 'bs_favoris';
  private ids$ = new BehaviorSubject<number[]>(this.load());

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  private load(): number[] {
    if (!isPlatformBrowser(this.platformId)) return [];
    try {
      return JSON.parse(localStorage.getItem(this.key) || '[]');
    } catch { return []; }
  }

  private save(ids: number[]): void {
    if (!isPlatformBrowser(this.platformId)) return;
    localStorage.setItem(this.key, JSON.stringify(ids));
    this.ids$.next(ids);
  }

  getIds$() { return this.ids$.asObservable(); }

  getIds(): number[] { return this.ids$.getValue(); }

  isFavori(id: number): boolean {
    return this.ids$.getValue().includes(id);
  }

  toggle(id: number): void {
    const ids = this.ids$.getValue();
    if (ids.includes(id)) {
      this.save(ids.filter(i => i !== id));
    } else {
      this.save([...ids, id]);
    }
  }

  count(): number { return this.ids$.getValue().length; }
}