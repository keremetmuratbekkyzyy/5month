import { create } from 'zustand'

export const useFavoriteStore = create((set) => ({
  favoriteProducts: [],

  addFavorite: (product) =>
    set((state) => ({
      favoriteProducts: [...state.favoriteProducts, product],
    })),

  removeFavorite: (id) =>
    set((state) => ({
      favoriteProducts: state.favoriteProducts.filter(
        (product) => product.id !== id
      ),
    })),
}))
