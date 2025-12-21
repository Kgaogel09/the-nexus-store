import { Component, computed, inject, input, signal } from '@angular/core';
import { ProductCard } from '../../components/product-card/product-card';
import { MatNavList, MatListItem, MatListItemTitle } from '@angular/material/list';
import { RouterLink } from '@angular/router';
import { MatMenuModule } from '@angular/material/menu';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';
import { Store } from '../../store/store';
import { FavoriteButton } from '../../components/favorite-button/favorite-button';
import { SearchInput } from '../../components/search-input/search-input';

type SortType = 'name' | 'price' | 'inStock' | 'default';

@Component({
  selector: 'app-products-grid',
  imports: [
    ProductCard,
    MatNavList,
    MatListItem,
    MatListItemTitle,
    RouterLink,
    MatMenuModule,
    MatIcon,
    MatButton,
    FavoriteButton,
    SearchInput,
  ],
  template: `
    <div
      class="flex md:flex-row-reverse justify-between items-center md:my-6 flex-wrap md:flex-nowrap"
    >
      <div class="flex items-center w-full md:w-auto gap-4 px-4">
        <app-search-input class="md:!hidden !block !flex-1" />
        <div class="flex flex-1 justify-end items-center">
          <button
            [hidden]="sortedProducts().length <= 1"
            matButton
            [matMenuTriggerFor]="sortMenu"
            class="!text-gray-900 !p-0"
          >
            <div class="flex items-center gap-1 font-medium capitalize">
              <span> Sort by {{ getSortLabel() }}</span>
              <mat-icon fontIcon="keyboard_arrow_down"></mat-icon>
            </div>
          </button>
          <mat-menu #sortMenu="matMenu">
            @for (option of sortOptions; track option.value) {
            <button mat-menu-item (click)="setSort(option.value)">
              <div class="flex justify-between items-center w-full gap-4">
                <span>{{ option.label }}</span>
                @if (sortBy() === option.value) {
                <mat-icon class="!text-base !m-0 !p-0">check_small</mat-icon>
                }
              </div>
            </button>
            }
          </mat-menu>
        </div>
      </div>

      <div class="md:!overflow-hidden !overflow-x-auto !touch-auto w-fit px-4 md:px-0">
        <mat-nav-list class="!flex !gap-3 !min-w-max md:!min-w-0">
          @for (category of categories(); track category) { @let isActive = category ===
          this.category();
          <mat-list-item
            [routerLink]="['/products', category]"
            [activated]="isActive"
            class="!rounded-md md:!w-auto !w-full border border-gray-900 !h-[40px] capitalize  w-fit"
            [class.!bg-gray-900]="isActive"
            [class.!bg-white]="!isActive"
          >
            <span
              matListItemTitle
              class="!font-medium"
              [class.!text-gray-900]="!isActive"
              [class.!text-white]="isActive"
            >
              {{ category === 'all' ? 'all categories' : category }}
            </span>
          </mat-list-item>
          }
        </mat-nav-list>
      </div>
    </div>

    <div class="px-4 md:px-0">
      <h1 class="text-2xl font-bold text-gray-900 capitalize">
        {{ category() === 'all' ? 'all categories' : category() }}
      </h1>
      <p class="text-base text-gray-600">Viewing {{ sortedProducts().length }} products</p>
      <div class="responsive-grid mt-6">
        @for(product of visibleProducts(); track product.id) {
        <app-product-card [product]="product"
          ><app-favorite-button
            class="!absolute right-3 top-3 z-10 !bg-white !border-0 rounded-md shadow-md transition-all duration-200 hover:scale-110 hover:shadow-lg"
            [product]="product"
            [isFavorites]="false"
            [style.view-transition-name]="'favorite-button' + product.id"
        /></app-product-card>
        }
      </div>
      @if (visibleCount() < sortedProducts().length) {
      <div class="flex justify-center my-12">
        <button
          class="!bg-gray-900 hover:!bg-gray-900 hover:!text-white !rounded-md !py-3 !min-w-[200px]"
          matButton="filled"
          (click)="loadMore()"
        >
          Load More
        </button>
      </div>

      }
    </div>
  `,
  styles: ``,
})
export class ProductsGrid {
  category = input<string>('all');

  sortBy = signal<SortType>('default');

  pageSize: number = 8;
  visibleCount = signal<number>(this.pageSize);

  store = inject(Store);

  sortedProducts = computed(() => {
    try {
      const products = this.store?.filteredProducts() || [];
      const sortType = this.sortBy();
      const sorted = [...products];

      switch (sortType) {
        case 'name':
          return sorted.sort((a, b) => a.name?.localeCompare(b.name) || 0);

        case 'price':
          return sorted.sort((a, b) => (a.price || 0) - (b.price || 0));

        case 'inStock':
          return sorted.sort((a, b) => {
            const stockDiff = Number(b.inStock) - Number(a.inStock);
            return stockDiff || a.name?.localeCompare(b.name) || 0;
          });

        default:
          return sorted;
      }
    } catch (error) {
      console.error('Error sorting products:', error);
      return [];
    }
  });

  visibleProducts = computed(() => {
    try {
      const products = this.sortedProducts();
      const count = this.visibleCount();
      return products.slice(0, Math.max(0, count));
    } catch (error) {
      console.error('Error getting visible products:', error);
      return [];
    }
  });

  categories = signal<string[]>([
    'all',
    'electronics',
    'wearables',
    'accessories',
    'audio',
    'bags',
    'outdoors',
    'stationery',
  ]);

  sortOptions = [
    { value: 'default' as SortType, label: 'Our picks' },
    { value: 'name' as SortType, label: 'Name' },
    { value: 'price' as SortType, label: 'Price' },
    { value: 'inStock' as SortType, label: 'In stock' },
  ];

  setSort(type: SortType): void {
    try {
      this.sortBy.set(type);
    } catch (error) {
      console.error('Error setting sort type:', error);
    }
  }

  getSortLabel(): string {
    try {
      const option = this.sortOptions.find((opt) => opt.value === this.sortBy());
      if (option?.label === 'Our picks') {
        return '';
      }

      return option?.label || ''; // Return empty string instead of 'Sort'
    } catch (error) {
      console.error('Error getting sort label:', error);
      return '';
    }
  }

  loadMore(): void {
    try {
      const total = this.sortedProducts().length;
      const newCount = this.visibleCount() + 4;
      this.visibleCount.set(Math.min(newCount, total));
    } catch (error) {
      console.error('Error loading more products:', error);
    }
  }

  constructor() {
    try {
      if (this.store) {
        this.store.setCategory(this.category);
      }
    } catch (error) {
      console.error('Error initializing store category:', error);
    }
  }
}
