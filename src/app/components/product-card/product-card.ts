import { Component, computed, input } from '@angular/core';
import { Product } from '../../models/products';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-product-card',
  imports: [DecimalPipe],
  template: `
    <div class="cursor-pointer overflow-hidden flex flex-col h-full">
      <img
        [src]="product().imageUrl"
        alt="{{ product().name }} product image"
        class="w-full h-[450px] object-cover"
      />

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
  stockStatus = computed(() => (this.product().inStock ? 'In Stock' : 'Out of Stock'));
  stockClass = computed(() => (this.product().inStock ? 'text-[#4caf50]' : 'text-[#e71d34]'));
}
