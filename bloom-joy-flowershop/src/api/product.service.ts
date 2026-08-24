import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { PATH } from "./constant";
const baseUrl = process.env.NEXT_PUBLIC_BASE_API_URL;
const token = process.env.NEXT_PUBLIC_TOKEN;

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: fetchBaseQuery({
    baseUrl: baseUrl,
    prepareHeaders: (headers) => {
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getProducts: builder.query<any, void>({
      query: () => `${PATH.PRODUCT}?populate=all`,
    }),
    getProductDetail: builder.query<any, string>({
      query: (slug) => `${PATH.PRODUCT}?filters[slug][$eq]=${slug}&populate=all`,
    })
  }),
});

export const { useGetProductsQuery , useGetProductDetailQuery } = productApi;
