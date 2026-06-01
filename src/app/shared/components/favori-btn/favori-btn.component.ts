import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FavorisService } from '../../../core/services/favoris.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-favori-btn',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button class="fav-btn"
            [class.on]="isFavori"
            (click)="toggle($event)"
            [title]="isFavori ? 'Retirer des favoris' : 'Ajouter aux favoris'">
      <svg width="18" height="18" viewBox="0 0 24 24"
           [attr.fill]="isFavori ? '#e8a830' : 'none'"
           stroke="#e8a830" stroke-width="2"
           stroke-linecap="round" stroke-linejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
      </svg>
    </button>
  `,
  styles: [`
    .fav-btn {
      width: 34px; height: 34px;
      background: rgba(255,255,255,.9);
      backdrop-filter: blur(8px);
      border: none; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; transition: all .25s;
      box-shadow: 0 2px 8px rgba(0,0,0,.15);
    }
    .fav-btn:hover {
      transform: scale(1.15);
      background: #fff;
      box-shadow: 0 4px 14px rgba(0,0,0,.2);
    }
    .fav-btn.on {
      background: rgba(240,188,85,.15);
      border: 1.5px solid rgba(232,168,48,.3);
    }
    .fav-btn.on:hover { background: rgba(240,188,85,.25); }
  `]
})
export class FavoriBtnComponent implements OnInit, OnDestroy {

  @Input() bienId!: number;
  isFavori = false;
  private sub!: Subscription;

  constructor(private favorisService: FavorisService) {}

  ngOnInit(): void {
    this.sub = this.favorisService.getIds$().subscribe(() => {
      this.isFavori = this.favorisService.isFavori(this.bienId);
    });
  }

  ngOnDestroy(): void { this.sub?.unsubscribe(); }

  toggle(event: Event): void {
    event.stopPropagation();
    this.favorisService.toggle(this.bienId);
  }
}