import { Component, inject } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MatBadge } from '@angular/material/badge';
import { Store } from '../../store/store';

@Component({
  selector: 'app-header-actions',
  imports: [MatIconButton, MatIcon, RouterLink, MatBadge],
  template: `
    <button
      [matBadge]="store.wishlistCount()"
      [matBadgeHidden]="store.wishlistCount() === 0"
      matIconButton
      routerLink="/favorites"
      aria-label="Favorites"
    >
      <mat-icon>favorite</mat-icon>
    </button>
  `,
  styles: ``,
})
export class HeaderActions {
  store = inject(Store);
}
