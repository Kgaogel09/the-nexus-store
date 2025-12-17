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

export interface StoreState {
  products: Product[];
  category: string;
}

const initialState: StoreState = {
  products: PRODUCTS_DATA,
  category: 'all',
};

export const Store = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withComputed(({ products, category }) => ({
    filteredProducts: () => {
      if (category() === 'all') return products();
      const selected = category().toLowerCase();
      return products().filter((p) => p.category.toLowerCase() === selected);
    },
  })),

  withMethods((store) => ({
    setCategory: signalMethod<string>((category: string) => {
      patchState(store, { category });
    }),
  }))
);
