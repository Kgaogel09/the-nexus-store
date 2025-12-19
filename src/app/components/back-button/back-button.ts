import { Component, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-back-button',
  imports: [RouterLink, MatButton, MatIcon],
  template: `
    <button
      matButton
      [routerLink]="navigateTo() ?? null"
      class="-ms-2 flex items-center gap-1 !capitalize !text-gray-600"
    >
      <mat-icon fontIcon="arrow_back"></mat-icon>{{ label() }}
    </button>
  `,
  styles: `
    :host {
      display: block;
    }
 `,
})
export class BackButton {
  label = input<string>('');
  navigateTo = input<string>();
}
