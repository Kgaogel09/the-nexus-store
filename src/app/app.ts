import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  template: `
    <div class="min-h-screen flex flex-col">
      <app-header />
      <main class="max-w-[1440px] mx-auto grow w-full py-4"><router-outlet /></main>
      <app-footer />
    </div>
  `,
  styles: [],
})
export class App {}
