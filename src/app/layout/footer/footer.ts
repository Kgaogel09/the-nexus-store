import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-footer',
  imports: [MatIcon],
  template: `
    <footer class="bg-gray-900 text-white p-6 w-full">
      <div class="max-w-[1440px] mx-auto">
        <div class="flex flex-col md:flex-row justify-between items-center">
          <div class="mb-4 md:mb-0">
            <div class="flex items-center gap-2">
              <a href="#" class="text-xl font-bold text-center"
                >The Nexus <br />
                <small class="text-xs font-light">Connection. Discovery. Retail. </small></a
              >
            </div>
          </div>

          <div class="flex flex-wrap justify-center gap-6 mb-4 md:mb-0">
            <a href="#" class="text-gray-300 hover:text-white">Home</a>
            <a href="/favorites" class="text-gray-300 hover:text-white">Favorites</a>
            <a href="#" class="text-gray-300 hover:text-white">FAQs</a>
          </div>

          <div class="flex gap-4">
            <a href="#" class="text-gray-300 hover:text-white">
              <mat-icon>facebook</mat-icon>
            </a>
            <a href="#" class="text-gray-300 hover:text-white">
              <mat-icon>mail</mat-icon>
            </a>
            <a href="#" class="text-gray-300 hover:text-white">
              <mat-icon>call</mat-icon>
            </a>
          </div>
        </div>

        <div class="mt-6 pt-6 border-t border-gray-700 text-center text-gray-400 text-sm">
          <p>&copy; {{ currentYear }} The Nexus Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `,
  styles: ``,
})
export class Footer {
  currentYear = new Date().getFullYear();
}
