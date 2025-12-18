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
  wishlistItems: Product[];
}

const initialState: StoreState = {
  products: PRODUCTS_DATA,
  category: 'all',
  wishlistItems: [],
} as StoreState;

export const Store = signalStore(
  { providedIn: 'root' },

  withState(initialState),

  withComputed(({ products, category, wishlistItems }) => ({
    filteredProducts: computed(() => {
      if (category() === 'all') return products();
      const selected = category().toLowerCase();
      return products().filter((p) => p.category.toLowerCase() === selected);
    }),
    wishlistCount: computed(() => {
      return wishlistItems().length;
    }),
  })),

  withMethods((store, toaster = inject(Toaster)) => ({
    setCategory: signalMethod<string>((category: string) => {
      patchState(store, { category });
    }),

    addToWishList: (product: Product) => {
      const updatedWishlistItems = produce(store.wishlistItems(), (draft) => {
        if (!draft.find((p) => p.id === product.id)) {
          draft.push(product);
        }
      });
      patchState(store, { wishlistItems: updatedWishlistItems });

      toaster.success('Item added to wishlist');
    },
    removeFromWishList: (product: Product) => {
      patchState(store, {
        wishlistItems: store.wishlistItems().filter((p) => p.id !== product.id),
      });
      toaster.error('Item removed from wishlist');
    },

    clearWishlist: () => {
      patchState(store, { wishlistItems: [] });
      toaster.error('Favourites cleared');
    },
  }))
);
