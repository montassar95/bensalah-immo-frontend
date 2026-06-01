import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LangService } from './core/services/lang.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`
})
export class App implements OnInit {

  constructor(private langService: LangService) {}

  ngOnInit(): void {
    this.langService.init();
  }
}