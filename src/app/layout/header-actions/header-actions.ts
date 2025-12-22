import { Component, inject, signal } from '@angular/core';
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
      (click)="toggleAdmin()"
      matIconButton
      [attr.aria-label]="isAdmin() ? 'Revoke Admin' : 'Grant Admin'"
    >
      <mat-icon [style.view-transition-name]="'admin-icon'">{{
        isAdmin() ? 'admin_panel_settings' : 'person'
      }}</mat-icon>
    </button>
    <button
      [matBadge]="store.wishlistCount()"
      [matBadgeHidden]="store.wishlistCount() === 0"
      matIconButton
      routerLink="/favorites"
      aria-label="Favorites"
    >
      <mat-icon [style.view-transition-name]="'favorite-icon'">favorite</mat-icon>
    </button>
  `,
  styles: ``,
})
export class HeaderActions {
  store = inject(Store);
  isAdmin = signal(localStorage.getItem('isAdmin') === 'true');

  toggleAdmin() {
    const newStatus = !this.isAdmin();
    localStorage.setItem('isAdmin', newStatus.toString());
    this.isAdmin.set(newStatus);
  }
}
