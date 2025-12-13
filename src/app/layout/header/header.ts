import { Component } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { HeaderActions } from '../header-actions/header-actions';

@Component({
  selector: 'app-header',
  imports: [MatToolbar, HeaderActions],
  template: `
    <mat-toolbar class="w-full py-2 shadow-sm">
      <div class="max-w-[1440px] mx-auto w-full flex justify-between items-center">
        <a href="#" class="text-xl font-bold">The Nexus</a><app-header-actions></app-header-actions>
      </div>
    </mat-toolbar>
  `,
  styles: ``,
})
export class Header {}
