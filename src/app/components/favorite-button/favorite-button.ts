import { Component, computed, inject, input } from '@angular/core';
import { Product } from '../../models/products';
import { Store } from '../../store/store';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-favorite-button',
  imports: [MatIconButton, MatIcon],
  template: `
    <button
      matIconButton
      [class]="getIconColor()"
      (click)="toggleWishlist(product())"
      class="h-10 !bg-white !border-0 shadow-md flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110 hover:shadow-lg"
    >
      <mat-icon
        aria-hidden="false"
        aria-label="Example home icon"
        [fontIcon]="getIcon()"
      ></mat-icon>
    </button>
  `,
  styles: ``,
})
export class FavoriteButton {
  store = inject(Store);
  product = input.required<Product>();
  isFavorites = input.required<boolean>();
  isInWishlist = computed(() => this.store.wishlistItems().find((p) => p.id === this.product().id));

  getIcon(): string {
    if (!this.isFavorites()) {
      return this.isInWishlist() ? 'favorite' : 'favorite_border';
    }
    return 'delete';
  }

  getIconColor(): string {
    if (!this.isFavorites()) {
      return this.isInWishlist() ? '!text-emerald-500' : '!text-gray-400';
    }
    return '!text-red-500';
  }

  toggleWishlist(product: Product) {
    if (!this.isFavorites()) {
      return this.isInWishlist()
        ? this.store.removeFromWishList(product)
        : this.store.addToWishList(product);
    }
    return this.store.removeFromWishList(product);
  }
}
