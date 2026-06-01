import { Component } from '@angular/core';
import { FooterComponent } from '../../../shared/components/footer/footer';
import { NavbarComponent } from '../../../shared/components/navbar/navbar';
import { WaFabComponent } from '../../../shared/components/wa-fab/wa-fab';
import { CtaBannerComponent } from './cta-banner/cta-banner';
import { HeroComponent } from './hero/hero';
import { PillarsComponent } from './pillars/pillars';
 

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    NavbarComponent,
    FooterComponent,
    WaFabComponent,
    HeroComponent,
    PillarsComponent,
    CtaBannerComponent,
  ],
  template: `
    <app-navbar></app-navbar>
    <app-hero></app-hero>
    <app-pillars></app-pillars>
    <app-cta-banner></app-cta-banner>
    <app-footer></app-footer>
    <app-wa-fab></app-wa-fab>
  `
})
export class Home {}