import { Component, computed, input, signal } from '@angular/core';
import { Product } from '../../models/products';
import { ProductCard } from '../../components/product-card/product-card';
import { MatNavList, MatListItem, MatListItemTitle } from '@angular/material/list';
import { RouterLink } from '@angular/router';
import { MatMenuModule } from '@angular/material/menu';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';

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
  ],
  template: `
    <div class="flex justify-between items-center my-6">
      <mat-nav-list class="!flex gap-3">
        @for (category of categories(); track category) { @let isActive = category ===
        this.category();
        <mat-list-item
          [routerLink]="['/products', category]"
          [activated]="isActive"
          class="!rounded-md !w-auto border border-gray-900 !h-[40px] capitalize"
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

      <div class="flex items-center">
        <button
          [hidden]="sortedProducts().length <= 1"
          matButton
          [matMenuTriggerFor]="sortMenu"
          class="!text-gray-900"
        >
          <div class="flex items-center gap-2 font-medium capitalize">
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

    <h1 class="text-2xl font-bold text-gray-900 capitalize">
      {{ category() === 'all' ? 'all categories' : category() }}
    </h1>
    <p class="text-base text-gray-600">Viewing {{ sortedProducts().length }} products</p>
    <div class="responsive-grid mt-6">
      @for(product of visibleProducts(); track product.id) {
      <app-product-card [product]="product" /> }
    </div>
    @if (visibleCount() < sortedProducts().length) {
    <div class="flex justify-center my-12">
      <button
        class="!text-gray-900 hover:!bg-gray-900 hover:!text-white !rounded-md"
        matButton="elevated"
        (click)="loadMore()"
      >
        Load More
      </button>
    </div>
    }
  `,
  styles: ``,
})
export class ProductsGrid {
  category = input<string>('all');

  sortBy = signal<SortType>('default');

  pageSize: number = 8; // how many products to show initially
  visibleCount = signal<number>(this.pageSize);

  products = signal<Product[]>([
    {
      id: 'p-001',
      name: 'Apex Wireless Headphones',
      description: 'Over-ear wireless headphones with clean sound and long battery life.',
      brand: 'Apex audio',
      price: 1499,
      imageUrl: 'https://images.unsplash.com/photo-1519046904884-53103b34b206',
      reviewCount: 128,
      inStock: true,
      category: 'electronics',
    },
    {
      id: 'p-002',
      name: 'Nimbus Smartwatch',
      description: 'Lifestyle smartwatch with fitness tracking and quick notifications.',
      brand: 'Nimbus',
      price: 2199,
      imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9',
      reviewCount: 86,
      inStock: true,
      category: 'wearables',
    },
    {
      id: 'p-003',
      name: 'Chrono Desk Lamp',
      description: 'LED lamp with warm light, adjustable arm, and touch controls.',
      brand: 'LumaCo',
      price: 349,
      imageUrl: 'https://images.unsplash.com/photo-1505692794403-34d0984388bd',
      reviewCount: 42,
      inStock: false,
      category: 'home',
    },
    {
      id: 'p-004',
      name: 'Volt Portable Charger',
      description: '10,000mAh power bank with fast charge support.',
      brand: 'VoltTech',
      price: 299,
      imageUrl: 'https://images.unsplash.com/photo-1583225205283-4a94c7061c3b',
      reviewCount: 201,
      inStock: true,
      category: 'accessories',
    },
    {
      id: 'p-005',
      name: 'Orbit Bluetooth Speaker',
      description: 'Pocket-sized speaker with water resistance and rich sound.',
      brand: 'Orbit',
      price: 899,
      imageUrl: 'https://images.unsplash.com/photo-1519677100203-a0e668c92439',
      reviewCount: 65,
      inStock: true,
      category: 'audio',
    },
    {
      id: 'p-006',
      name: 'Zen Keyboard',
      description: 'Low-profile wireless keyboard with quiet keys.',
      brand: 'KeyFlow',
      price: 799,
      imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
      reviewCount: 59,
      inStock: true,
      category: 'electronics',
    },
    {
      id: 'p-007',
      name: 'Skyline Laptop Bag',
      description: 'Protective laptop bag with padded interior and clean look.',
      brand: 'UrbanGear',
      price: 599,
      imageUrl: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f',
      reviewCount: 33,
      inStock: true,
      category: 'bags',
    },
    {
      id: 'p-008',
      name: 'Nimbus wrist band',
      description: 'Breathable wrist band designed for comfort and grip.',
      brand: 'Airstride',
      price: 1299,
      imageUrl: 'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f',
      reviewCount: 144,
      inStock: true,
      category: 'accessories',
    },
    {
      id: 'p-009',
      name: 'Aurora Sunglasses',
      description: 'UV-protected sunglasses with a lightweight frame.',
      brand: 'SunWave',
      price: 499,
      imageUrl: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb',
      reviewCount: 27,
      inStock: true,
      category: 'accessories',
    },
    {
      id: 'p-010',
      name: 'Pulse Fitness Band',
      description: 'Slim fitness band with step tracking and sleep monitoring.',
      brand: 'Pulse',
      price: 699,
      imageUrl: 'https://images.unsplash.com/photo-1516269923456-14d99e3f0bec',
      reviewCount: 112,
      inStock: false,
      category: 'wearables',
    },
    {
      id: 'p-011',
      name: 'Echo Wireless Mouse',
      description: 'Ergonomic mouse with adjustable DPI and silent clicks.',
      brand: 'TechEase',
      price: 249,
      imageUrl: 'https://images.unsplash.com/photo-1587825140708-9810f9f4fcaa',
      reviewCount: 88,
      inStock: true,
      category: 'electronics',
    },
    {
      id: 'p-012',
      name: 'Horizon Monitor',
      description: '24-inch full-HD monitor with vivid color and thin bezels.',
      brand: 'VisioMax',
      price: 1899,
      imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3',
      reviewCount: 61,
      inStock: true,
      category: 'electronics',
    },
    {
      id: 'p-013',
      name: 'Arctic Water Bottle',
      description: 'Stainless steel bottle that keeps drinks cold for hours.',
      brand: 'ArcticWave',
      price: 199,
      imageUrl: 'https://images.unsplash.com/photo-1557425529-b1ae9c141e7d',
      reviewCount: 74,
      inStock: true,
      category: 'outdoors',
    },
    {
      id: 'p-014',
      name: 'Studio Microphone',
      description: 'USB mic built for clear streaming and recording.',
      brand: 'SoundCore',
      price: 1299,
      imageUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea',
      reviewCount: 98,
      inStock: true,
      category: 'audio',
    },
    {
      id: 'p-015',
      name: 'Vert Backpack',
      description: 'Everyday backpack with multiple compartments and a sleek profile.',
      brand: 'CarryOne',
      price: 699,
      imageUrl: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1',
      reviewCount: 53,
      inStock: true,
      category: 'bags',
    },
    {
      id: 'p-016',
      name: 'Focus Notebook',
      description: 'Hardcover notebook with smooth paper for writing and sketching.',
      brand: 'WriteCo',
      price: 149,
      imageUrl: 'https://images.unsplash.com/photo-1508154048109-de555266b9c5',
      reviewCount: 22,
      inStock: true,
      category: 'stationery',
    },
  ]);

  filteredProducts = computed(() => {
    if (this.category() === 'all') return this.products();
    const selected = this.category().toLowerCase();
    return this.products().filter((p) => p.category.toLowerCase() === selected);
  });

  sortedProducts = computed(() => {
    const products = this.filteredProducts();
    const sortType = this.sortBy();
    const sorted = [...products];

    switch (sortType) {
      case 'name':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));

      case 'price':
        return sorted.sort((a, b) => a.price - b.price);

      case 'inStock':
        return sorted.sort((a, b) => {
          const stockDiff = Number(b.inStock) - Number(a.inStock);
          return stockDiff || a.name.localeCompare(b.name);
        });

      default:
        return sorted;
    }
  });

  visibleProducts = computed(() => {
    return this.sortedProducts().slice(0, this.visibleCount());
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
    this.sortBy.set(type);
  }

  getSortLabel(): string {
    const option = this.sortOptions.find((opt) => opt.value === this.sortBy());
    return option?.label || 'Sort';
  }

  loadMore(): void {
    const total = this.sortedProducts().length;
    const newCount = this.visibleCount() + 4;
    this.visibleCount.set(Math.min(newCount, total));
  }
}
