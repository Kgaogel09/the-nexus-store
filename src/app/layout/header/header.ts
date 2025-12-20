import { Component, inject } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { HeaderActions } from '../header-actions/header-actions';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { SearchInput } from '../../components/search-input/search-input';

@Component({
  selector: 'app-header',
  imports: [MatToolbar, HeaderActions, FormsModule, MatIconModule, SearchInput],
  template: `
    <mat-toolbar class="w-full !py-10 shadow-sm">
      <div class="max-w-[1440px] mx-auto w-full flex justify-between items-center">
        <a href="#" class="text-xl font-bold">The Nexus</a>
        <app-search-input class="!hidden md:!block !max-w-md !flex-1" />
        <app-header-actions />
      </div>
    </mat-toolbar>
  `,
  styles: ``,
})
export class Header {}
