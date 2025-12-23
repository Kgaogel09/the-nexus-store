import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormField } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { Store } from '../../store/store';
import { MatIconButton } from '@angular/material/button';

@Component({
  selector: 'app-search-input',
  imports: [MatFormField, MatInput, FormsModule, MatIconModule, MatIconButton],
  host: {
    role: 'search',
    class: 'search-input-container',
  },
  template: `
    <mat-form-field appearance="fill">
      <mat-icon class="small" fontIcon="search" />
      <input
        type="search"
        matInput
        placeholder="What are you looking for ?"
        [(ngModel)]="searchTerm"
        (ngModelChange)="onSearchChange($event)"
      />
      @if (searchTerm) {
      <button matIconButton aria-label="Clear" (click)="clearSearch()" type="button">
        <mat-icon class="small">close</mat-icon>
      </button>
      }
    </mat-form-field>
  `,
  styles: ``,
})
export class SearchInput {
  store = inject(Store);
  searchTerm = '';

  onSearchChange(term: string) {
    this.store.setSearchTerm(term);
  }

  clearSearch() {
    this.searchTerm = '';
    this.store.setSearchTerm('');
  }
}
