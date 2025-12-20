import { Component, inject } from '@angular/core';
import { Store } from '../../store/store';
import { ProductCard } from '../../components/product-card/product-card';
import { BackButton } from '../../components/back-button/back-button';
import { FavoriteButton } from '../../components/favorite-button/favorite-button';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-favourites',
  imports: [ProductCard, BackButton, FavoriteButton, MatButton, MatIcon, RouterLink],
  template: `
    <div class="flex flex-col justify-between gap-4 my-6 px-4 md:px-0">
      <app-back-button label="continue shopping" navigateTo="/products/all" />
      @if (store.wishlistCount() > 0 ) {
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold text-gray-900 capitalize">my favorites</h1>
        <p class="text-base text-gray-600">{{ store.wishlistCount() }} items</p>
      </div>
      <div class="responsive-grid">
        @for(product of store.wishlistItems(); track product.id) {
        <app-product-card [product]="product">
          <app-favorite-button
            class="!absolute right-3 top-3 z-10 !bg-white !border-0 rounded-md shadow-md transition-all duration-200 hover:scale-110 hover:shadow-lg"
            [product]="product"
            [isFavorites]="true"
        /></app-product-card>
        }
      </div>
      <div class="flex justify-center my-12">
        <button
          class="!bg-gray-900 hover:!bg-gray-900 hover:!text-white !rounded-md !min-w-[200px]"
          matButton="filled"
          (click)="store.clearWishlist()"
        >
          Clear Favourites
        </button>
      </div>
      }@else{
      <div class="flex flex-col items-center justify-center py-16 text-center">
        <div
          class="w-20 h-20 mb-8 rounded-full bg-gray-100 flex items-center justify-center shadow-md"
        >
          <mat-icon
            aria-hidden="false"
            aria-label="Example home icon"
            fontIcon="favorite_border"
            class="text-gray-400 transform scale-150"
          ></mat-icon>
        </div>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Your Favorites is empty</h2>
        <p class="text-gray-600 font-medium mb-8">Save items you like for later!</p>
        <button
          class="!text-gray-900 hover:!bg-gray-900 hover:!text-white !rounded-md !py-3 !min-w-[200px]"
          matButton="outlined"
          routerLink="/products/all"
        >
          Start Shopping
        </button>
      </div>
      }
    </div>
  `,
  styles: ``,
})
export class Favourites {
  store = inject(Store);
}
