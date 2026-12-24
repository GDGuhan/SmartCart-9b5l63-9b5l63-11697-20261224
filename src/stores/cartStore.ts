import { create } from "zustand";
import type { CartItem, Product } from "@/types";

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalAmount: () => number;
  totalWeight: () => number;
  itemCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: JSON.parse(localStorage.getItem("smartcart-items") || "[]"),

  addItem: (product, quantity) => {
    set((state) => {
      const existing = state.items.find((i) => i.product.id === product.id);
      let newItems: CartItem[];
      if (existing) {
        newItems = state.items.map((i) =>
          i.product.id === product.id
            ? {
                ...i,
                quantity: i.quantity + quantity,
                totalWeight: (i.quantity + quantity) * product.weight,
                totalPrice: (i.quantity + quantity) * product.price,
              }
            : i
        );
      } else {
        newItems = [
          ...state.items,
          {
            product,
            quantity,
            totalWeight: quantity * product.weight,
            totalPrice: quantity * product.price,
          },
        ];
      }
      localStorage.setItem("smartcart-items", JSON.stringify(newItems));
      return { items: newItems };
    });
  },

  removeItem: (productId) => {
    set((state) => {
      const newItems = state.items.filter((i) => i.product.id !== productId);
      localStorage.setItem("smartcart-items", JSON.stringify(newItems));
      return { items: newItems };
    });
  },

  updateQuantity: (productId, quantity) => {
    set((state) => {
      const newItems =
        quantity <= 0
          ? state.items.filter((i) => i.product.id !== productId)
          : state.items.map((i) =>
              i.product.id === productId
                ? {
                    ...i,
                    quantity,
                    totalWeight: quantity * i.product.weight,
                    totalPrice: quantity * i.product.price,
                  }
                : i
            );
      localStorage.setItem("smartcart-items", JSON.stringify(newItems));
      return { items: newItems };
    });
  },

  clearCart: () => {
    localStorage.removeItem("smartcart-items");
    set({ items: [] });
  },

  totalAmount: () => get().items.reduce((sum, i) => sum + i.totalPrice, 0),
  totalWeight: () => get().items.reduce((sum, i) => sum + i.totalWeight, 0),
  itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
}));
