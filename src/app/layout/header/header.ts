import { Component, inject } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { HeaderActions } from '../header-actions/header-actions';
import { MatFormField } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { Store } from '../../store/store';

@Component({
  selector: 'app-header',
  imports: [MatToolbar, HeaderActions, MatFormField, MatInput, FormsModule, MatIconModule],
  template: `
    <mat-toolbar class="w-full !py-10 shadow-sm">
      <div class="max-w-[1440px] mx-auto w-full flex justify-between items-center">
        <a href="#" class="text-xl font-bold">The Nexus</a>
        <mat-form-field appearance="fill" class="!hidden md:!block !flex-1 !max-w-md mx-8">
          <mat-icon class="small" fontIcon="search" />
          <input
            type="search"
            matInput
            placeholder="What are you looking for ?"
            [(ngModel)]="searchTerm"
            (ngModelChange)="onSearchChange($event)"
          />
        </mat-form-field>
        <app-header-actions />
      </div>
    </mat-toolbar>
  `,
  styles: ``,
})
export class Header {
  store = inject(Store);
  searchTerm = '';

  onSearchChange(term: string) {
    this.store.setSearchTerm(term);
  }
}
