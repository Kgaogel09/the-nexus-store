import { Component, computed, inject, input } from '@angular/core';
import { Store } from '../../store/store';
import { BackButton } from '../../components/back-button/back-button';
import { DecimalPipe, TitleCasePipe } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { FavoriteButton } from '../../components/favorite-button/favorite-button';
import { MatIconButton, MatAnchor } from '@angular/material/button';

@Component({
  selector: 'app-product-details',
  imports: [
    BackButton,
    TitleCasePipe,
    DecimalPipe,
    MatIcon,
    FavoriteButton,
    MatIconButton,
    MatAnchor,
  ],
  template: `
    <div class="flex flex-col gap-4 py-6 px-4 md:px-0">
      <app-back-button label="continue shopping" [navigateTo]="backRoute()" />
      @if (store.selectedItem(); as item){
      <div class="flex flex-col md:flex-row gap-8">
        <img
          [src]="item.imageUrl"
          [alt]="item.name"
          class="w-[500px] h-[500px] object-cover"
          [style.view-transition-name]="'product-image' + item.id"
          loading="lazy"
          decoding="async"
        />
        <div class="flex-1">
          <div class="text-xs rounded-xl bg-gray-100 px-2 py-1 w-fit mb-2">
            {{ item.category | titlecase }}
          </div>
          <h1 class="text-2xl font-bold mb-3">{{ item.name }}</h1>
          <p class="text-3xl font-bold mb-4">{{ item.price | number : '1.2-2' }} ZAR</p>

          <div
            class="flex items-center gap-2 border rounded-lg px-3 py-3 bg-white w-full mb-4"
            [class]="
              item.inStock
                ? 'border-emerald-600 text-emerald-600'
                : 'border-[#e71d34] text-[#e71d34]'
            "
          >
            <mat-icon [fontIcon]="item.inStock ? 'check_circle' : 'warning'" class="small" />

            <span class="text-xs text-gray-800">
              {{
                item.inStock
                  ? 'In stock and ready to ship'
                  : 'This item is currently out of stock. Add to favorites to get notified when available.'
              }}</span
            >
          </div>
          <p class="font-semibold mb-2">Description</p>
          <p class="text-gray-600 border-b border-gray-200 pb-4">{{ item.description }}</p>
          <div class="flex items-center gap-3 mb border-b border-gray-200 py-4">
            <button
              [disabled]="!item.inStock"
              class="w-2/3 gap-2 items-center !bg-gray-900 disabled:!bg-gray-200 disabled:!text-gray-500"
              matButton="filled"
            >
              <mat-icon fontIcon="shopping_cart" />Add to cart
            </button>
            <app-favorite-button [product]="item" [isFavorites]="false" />
            <button matIconButton>
              <mat-icon fontIcon="share" />
            </button>
          </div>
          <div class="pt-6 flex flex-col gap-2 text-gray-700 text-xs">
            <div class="flex items-center gap-3">
              <mat-icon fontIcon="local_shipping" class="small" />
              <span>Free shipping over 100 ZAR</span>
            </div>
            <div class="flex items-center gap-3">
              <mat-icon fontIcon="autorenew" class="small" />
              <span>30-days return policy</span>
            </div>
            <div class="flex items-center gap-3">
              <mat-icon fontIcon="shield" class="small" />
              <span>1-year warranty included</span>
            </div>
          </div>
        </div>
      </div>
      }
    </div>
  `,
  styles: ``,
})
export class ProductDetails {
  productId = input.required<string>();
  store = inject(Store);

  constructor() {
    this.store.setItemId(this.productId);
  }

  backRoute = computed(() => `/products/${this.store.category()}`);
}
