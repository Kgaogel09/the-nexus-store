import { Component, computed, inject, input } from '@angular/core';
import { Product } from '../../models/products';
import { DecimalPipe } from '@angular/common';
import { Store } from '../../store/store';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-product-card',
  imports: [DecimalPipe, RouterLink, MatCardModule],
  template: `
    <mat-card
      class="!rounded-none !bg-transparent !shadow-none cursor-pointer overflow-hidden flex flex-col h-full relative transition-all duration-200 ease-out hover:-translate-y-1 hover:!shadow-sm"
    >
      <img
        mat-card-image
        [src]="product().imageUrl"
        alt="{{ product().name }} product image"
        class="w-full h-[450px] object-cover"
        [routerLink]="['/product', product().id]"
        [style.view-transition-name]="'product-image' + product().id"
        loading="lazy"
        decoding="async"
      />

      <ng-content />

      <mat-card-content
        class="!flex !flex-col !flex-1 !py-8 !gap-2"
        [tabindex]="product().id"
        role="button"
        [routerLink]="['/product', product().id]"
      >
        <h3 class="text-base font-semibold text-gray-900 mb-2 leading-tight">
          {{ product().name }}
        </h3>
        <p class="text-sm text-gray-600 flex-1 leading-relaxed">{{ product().description }}</p>

        <div [class]="stockClass()">
          {{ stockStatus() }}
        </div>

        <div class="font-medium text-gray-900">{{ product().price | number : '1.2-2' }} ZAR</div>
      </mat-card-content>
    </mat-card>
  `,
  styles: ``,
})
export class ProductCard {
  product = input.required<Product>();
  store = inject(Store);
  stockStatus = computed(() => (this.product().inStock ? 'In Stock' : 'Out of Stock'));
  stockClass = computed(() => (this.product().inStock ? 'text-emerald-600' : 'text-[#e71d34]'));
}
