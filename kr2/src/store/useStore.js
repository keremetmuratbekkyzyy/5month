import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStore = create(
  persist(
    (set) => ({
      favorites: [],
      cart: [],
      myProducts: [],

      toggleFavorite: (product) =>
        set((state) => ({
          favorites: state.favorites.some((item) => item.id === product.id)
            ? state.favorites.filter((item) => item.id !== product.id)
            : [...state.favorites, product],
        })),

      addToCart: (product) =>
        set((state) => ({
          cart: state.cart.some((item) => item.id === product.id)
            ? state.cart.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              )
            : [...state.cart, { ...product, quantity: 1 }],
        })),

      changeQuantity: (id, change) =>
        set((state) => ({
          cart: state.cart
            .map((item) =>
              item.id === id
                ? { ...item, quantity: item.quantity + change }
                : item
            )
            .filter((item) => item.quantity > 0),
        })),

      removeFromCart: (id) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== id),
        })),

      addMyProduct: (id) =>
        set((state) => ({
          myProducts: [...state.myProducts, id],
        })),

      updateSavedProduct: (product) =>
        set((state) => ({
          favorites: state.favorites.map((item) =>
            item.id === product.id ? product : item
          ),
          cart: state.cart.map((item) =>
            item.id === product.id
              ? { ...product, quantity: item.quantity }
              : item
          ),
        })),

      removeMyProduct: (id) =>
        set((state) => ({
          myProducts: state.myProducts.filter((item) => item !== id),
          favorites: state.favorites.filter((item) => item.id !== id),
          cart: state.cart.filter((item) => item.id !== id),
        })),
    }),
    { name: "kr2-market-store" }
  )
);
