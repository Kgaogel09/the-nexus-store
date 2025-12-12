import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  template: `
    <app-header />
    <main class="max-w-[1440px] mx-auto py-16"><router-outlet /></main>
    <app-footer />
  `,
  styles: [],
})
export class App {}
