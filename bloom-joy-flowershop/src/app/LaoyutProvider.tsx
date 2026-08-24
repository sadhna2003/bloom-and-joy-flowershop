"use client";
import React from "react";
import { Header } from "@/components/common/Header";
import { store } from "@/utils/store";
import { Provider } from "react-redux";
const LaoyutProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <Provider store={store}>
      <Header />
      {children}
    </Provider>
  );
};

export default LaoyutProvider;
