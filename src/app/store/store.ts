import { Product } from '../models/products';
import { PRODUCTS_DATA } from '../data/products.data';
import {
  patchState,
  signalMethod,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';

import { produce } from 'immer';
import { computed, inject } from '@angular/core';
import { Toaster } from '../services/toaster';

export interface StoreState {
  products: Product[];
  category: string;
  searchTerm: string;
  wishlistItems: Product[];
  selectedItemId: string;
}

const loadWishlistFromStorage = (): Product[] => {
  try {
    const stored = localStorage.getItem('nexus-wishlist');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveWishlistToStorage = (wishlist: Product[]) => {
  try {
    localStorage.setItem('nexus-wishlist', JSON.stringify(wishlist));
  } catch {}
};

const initialState: StoreState = {
  products: PRODUCTS_DATA,
  category: 'all',
  searchTerm: '',
  wishlistItems: loadWishlistFromStorage(),
  selectedItemId: '',
} as StoreState;

export const Store = signalStore(
  { providedIn: 'root' },

  withState(initialState),

  withComputed(({ products, category, searchTerm, wishlistItems, selectedItemId }) => ({
    filteredProducts: computed(() => {
      let filtered = products();

      if (category() !== 'all') {
        const selected = category().toLowerCase();
        filtered = filtered.filter((p) => p.category.toLowerCase() === selected);
      }

      if (searchTerm()) {
        const search = searchTerm().toLowerCase();
        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(search) || p.description.toLowerCase().includes(search)
        );
      }

      return filtered;
    }),

    wishlistCount: computed(() => {
      return wishlistItems().length;
    }),

    selectedItem: computed(() => {
      return products().find((p) => p.id === selectedItemId());
    }),
  })),

  withMethods((store, toaster = inject(Toaster)) => ({
    setCategory: signalMethod<string>((category: string) => {
      patchState(store, { category });
    }),

    setItemId: signalMethod<string>((productId: string) => {
      patchState(store, { selectedItemId: productId });
    }),

    setSearchTerm: signalMethod<string>((searchTerm: string) => {
      patchState(store, { searchTerm });
    }),

    addToWishList: (product: Product) => {
      const updatedWishlistItems = produce(store.wishlistItems(), (draft) => {
        if (!draft.find((p) => p.id === product.id)) {
          draft.push(product);
        }
      });
      patchState(store, { wishlistItems: updatedWishlistItems });
      saveWishlistToStorage(updatedWishlistItems);

      toaster.success('Item added to wishlist');
    },
    removeFromWishList: (product: Product) => {
      const updatedWishlistItems = store.wishlistItems().filter((p) => p.id !== product.id);
      patchState(store, { wishlistItems: updatedWishlistItems });
      saveWishlistToStorage(updatedWishlistItems);
      toaster.error('Item removed from wishlist');
    },

    clearWishlist: () => {
      patchState(store, { wishlistItems: [] });
      saveWishlistToStorage([]);
      toaster.error('Favourites cleared');
    },
  }))
);
