import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { HeaderActions } from '../header-actions/header-actions';
import { MatIconModule } from '@angular/material/icon';
import { SearchInput } from '../../components/search-input/search-input';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [MatToolbar, HeaderActions, MatIconModule, SearchInput, RouterLink],
  template: `
    <mat-toolbar class="w-full !py-10 shadow-sm">
      <div class="max-w-[1440px] mx-auto w-full flex justify-between items-center">
        <a routerLink="#" class="text-xl font-bold">
          <img
            src="/nexus-logo.png"
            class="w-full max-w-[160px] h-auto"
            alt="Nexus Logo"
            width="160"
            height="130"
            loading="lazy"
            decoding="async"
            [style.view-transition-name]="'site-logo'"
          />
        </a>
        <app-search-input class="!hidden md:!block !max-w-md !flex-1" />
        <app-header-actions />
      </div>
    </mat-toolbar>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {}
