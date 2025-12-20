import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormField } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { Store } from '../../store/store';

@Component({
  selector: 'app-search-input',
  imports: [MatFormField, MatInput, FormsModule, MatIconModule],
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
}
