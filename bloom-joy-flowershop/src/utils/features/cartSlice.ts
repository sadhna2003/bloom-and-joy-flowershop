import { NewProduct, Product, Image } from "@/constants/product";
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

// export interface CartItem extends NewProduct {
//   quantity: number;
// }

export interface CartItem {
  product_id: string;
  title: string;
  slug: string;
  price: number;
  image?: Image[]; // optional
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  totalAmount: number;
  totalQuantity: number;
}
// Hydrate initial state from localStorage if exists
const getInitialCart = (): CartState => {
  if (typeof window !== "undefined") {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) return JSON.parse(storedCart);
  }
  return {
    items: [],
    totalAmount: 0,
    totalQuantity: 0,
  };
};

const initialState: CartState = getInitialCart();

// Utility function to update localStorage for cart state
export const updateLocalStorage = (state: CartState) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("cart", JSON.stringify(state));
  }
};

export const formatCartData = (cart: CartState, customerId: number) => {
  return {
    items: cart.items.map((item: CartItem) => ({
      title: item.title,
      slug: item.slug,
      price: item.price,
      product_id: item.product_id,
      image: item.image && item.image.length > 0 ? [item.image[0].id] : [], // extract only ids
      quantity: item.quantity,
    })),
    cart_status: "active",
    totalAmount: cart.totalAmount,
    totalQuantity: cart.totalQuantity,
    customer: customerId,
  };
};
// Utility function to calculate totals
const calculateTotals = (items: CartItem[]) => {
  const totalAmount = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const totalQuantity = items.reduce((total, item) => total + item.quantity, 0);
  return { totalAmount, totalQuantity };
};
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<NewProduct>) => {
      const newItem = {
        title: action.payload.title,
        slug: action.payload.slug,
        price: action.payload.price,
        product_id: action.payload.product_id,
        image: action.payload.image,
      };

      const existingItem = state.items.find(
        (item) => item.product_id === newItem.product_id
      );
      if (!existingItem) {
        state.items.push({
          ...newItem,
          quantity: 1,
        });
      } else {
        existingItem.quantity++;
      }
      const totals = calculateTotals(state.items);
      state.totalAmount = totals.totalAmount;
      state.totalQuantity = totals.totalQuantity;

      updateLocalStorage(state);
    },
    removeItem: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      const existingItem = state.items.find((item) => item.product_id === id);

      if (existingItem) {
        if (existingItem.quantity === 1) {
          // remove item completely if quantity = 1
          state.items = state.items.filter((item) => item.product_id !== id);
        } else {
          // otherwise, just decrement
          existingItem.quantity--;
        }
      }

      const totals = calculateTotals(state.items);
      state.totalAmount = totals.totalAmount;
      state.totalQuantity = totals.totalQuantity;

      updateLocalStorage(state);
    },
    removeAll: (state) => {
      state.items = [];
      state.totalAmount = 0;
      state.totalQuantity = 0;
      updateLocalStorage(state);
    },
    removePartialcularItem: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      state.items = state.items.filter((item) => item.product_id !== id);

      const totals = calculateTotals(state.items);
      state.totalAmount = totals.totalAmount;
      state.totalQuantity = totals.totalQuantity;

      updateLocalStorage(state);
    },
    // Hydrate cart from localStorage manually (optional)
    rehydrateCart: (state) => {
      const storedCart =
        typeof window !== "undefined" ? localStorage.getItem("cart") : null;
      if (storedCart) {
        const parsed = JSON.parse(storedCart);
        state.items = parsed.items || [];
        state.totalAmount = parsed.totalAmount || 0;
        state.totalQuantity = parsed.totalQuantity || 0;
      }
    },

    // set cart data from api call
    setCart: (state, action: PayloadAction<CartState>) => {
      state.items = action.payload.items;
      const totals = calculateTotals(state.items);
      state.totalAmount = totals.totalAmount;
      state.totalQuantity = totals.totalQuantity;
      updateLocalStorage(state);
    },
  },
});

export const {
  addItem,
  removeItem,
  removeAll,
  removePartialcularItem,
  rehydrateCart,
  setCart,
} = cartSlice.actions;
export default cartSlice.reducer;
