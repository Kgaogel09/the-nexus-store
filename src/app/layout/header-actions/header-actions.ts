import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';

@Component({
  selector: 'app-header-actions',
  imports: [MatIconButton, MatIcon],
  template: `
    <button matIconButton>
      <mat-icon>favorite</mat-icon>
    </button>
  `,
  styles: ``,
})
export class HeaderActions {}
