import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header-actions',
  imports: [MatIconButton, MatIcon, RouterLink],
  template: `
    <button matIconButton routerLink="/favorites" aria-label="Favorites">
      <mat-icon>favorite</mat-icon>
    </button>
  `,
  styles: ``,
})
export class HeaderActions {}
