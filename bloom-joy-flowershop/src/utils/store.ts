import { configureStore } from "@reduxjs/toolkit";
import cartSlice from "./features/cartSlice";
import { productApi } from "@/api/product.service";
import authSlice from "./features/authSlice";
import { authApi } from "@/api/auth.service";
import { cartApi } from "@/api/cart.service";
import { orderApi } from "@/api/order.service";
export const store = configureStore({
  reducer: {
    cart: cartSlice,
    auth: authSlice,
    [productApi.reducerPath]: productApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [cartApi.reducerPath]: cartApi.reducer,
    [orderApi.reducerPath]: orderApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      productApi.middleware,
      authApi.middleware,
      cartApi.middleware,
      orderApi.middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
