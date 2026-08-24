import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

// Initialize state from localStorage
const initialState = {
  jwt: typeof window !== "undefined" ? localStorage.getItem("jwt") : null,
  user:
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("user") || "null")
      : null,
  isAuthenticated:
    typeof window !== "undefined"
      ? !!localStorage.getItem("jwt") &&
        !!localStorage.getItem("isAuthenticated")
      : false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{
        user: any;
        jwt: string;
        isAuthenticated: boolean;
      }>
    ) => {
      const { user, jwt, isAuthenticated } = action.payload;
      state.user = user;
      state.jwt = jwt;
      state.isAuthenticated = isAuthenticated;
      if (typeof window !== "undefined") {
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("jwt", jwt);
        localStorage.setItem(
          "isAuthenticated",
          JSON.stringify(isAuthenticated)
        );
      }
    },
    clearCredentials: (state) => {
      state.user = null;
      state.jwt = null;
      if (typeof window !== "undefined") {
        localStorage.removeItem("user");
        localStorage.removeItem("jwt");
        localStorage.removeItem("isAuthenticated");
      }
    },
    rehydrateAuth: (state) => {
      if (typeof window !== "undefined") {
        const jwt = localStorage.getItem("jwt");
        const user = JSON.parse(localStorage.getItem("user") || "null");
        const isAuthenticated = JSON.parse(
          localStorage.getItem("isAuthenticated") || "false"
        );

        state.jwt = jwt;
        state.user = user;
        state.isAuthenticated = isAuthenticated;
      }
    },
  },
});

export const { setCredentials, clearCredentials, rehydrateAuth  } =
  authSlice.actions;

export default authSlice.reducer;
