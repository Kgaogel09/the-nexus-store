import { Component, computed, inject, input } from '@angular/core';
import { Product } from '../../models/products';
import { DecimalPipe } from '@angular/common';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { Store } from '../../store/store';

@Component({
  selector: 'app-product-card',
  imports: [DecimalPipe, MatIconButton, MatIcon],
  template: `
    <div class="cursor-pointer overflow-hidden flex flex-col h-full relative">
      <img
        [src]="product().imageUrl"
        alt="{{ product().name }} product image"
        class="w-full h-[450px] object-cover"
      />

      <button
        matIconButton
        [class]="isInWishlist() ? '!text-emerald-500' : '!text-gray-400'"
        (click)="toggleWishlist(product())"
        class="!absolute !bg-white  !border-0 shadow-md right-3 top-3 z-10 h-10 flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110 hover:shadow-lg"
      >
        <mat-icon
          aria-hidden="false"
          aria-label="Example home icon"
          [fontIcon]="isInWishlist() ? 'favorite' : 'favorite_border'"
        ></mat-icon>
      </button>

      <div class="flex flex-col flex-1 py-8 gap-2" [tabindex]="product().id" role="button">
        <h3 class="text-base font-semibold text-gray-900 mb-2 leading-tight">
          {{ product().name }}
        </h3>
        <p class="text-sm text-gray-600 flex-1 leading-relaxed">{{ product().description }}</p>

        <div [class]="stockClass()">
          {{ stockStatus() }}
        </div>
        <div class="flex items-center justify-between mt-auto">
          <span class="font-medium text-gray-900"
            >{{ product().price | number : '1.2-2' }} ZAR</span
          >
        </div>
      </div>
    </div>
  `,
  styles: ``,
})
export class ProductCard {
  product = input.required<Product>();
  store = inject(Store);
  isInWishlist = computed(() => this.store.wishlistItems().find((p) => p.id === this.product().id));
  toggleWishlist(product: Product) {
    if (this.isInWishlist()) {
      this.store.removeFromWishList(product);
    } else {
      this.store.addToWishList(product);
    }
  }
  stockStatus = computed(() => (this.product().inStock ? 'In Stock' : 'Out of Stock'));
  stockClass = computed(() => (this.product().inStock ? 'text-emerald-600' : 'text-[#e71d34]'));
}
