import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { PATH } from "./constant";
const baseUrl = process.env.NEXT_PUBLIC_BASE_API_URL;

export const cartApi = createApi({
  reducerPath: "cartApi",
  baseQuery: fetchBaseQuery({
    baseUrl: baseUrl,
  }),
  endpoints: (builder) => ({
    updateCart: builder.mutation<
      any,
      { cartId: string; data: any; jwt: string }
    >({
      query: ({ cartId, data, jwt }) => ({
        url: `${PATH.CART}/${cartId}`,
        method: "PUT",
        headers: { Authorization: `Bearer ${jwt}` },
        body: { data: data }, // pass updated cart object
      }),
    }),
    createCart: builder.mutation<any, { data: any; jwt: string }>({
      query: ({ data, jwt }) => ({
        url: PATH.CART,
        method: "POST",
        headers: { Authorization: `Bearer ${jwt}` },
        body: { data: data },
      }),
    }),
  }),
});

export const { useUpdateCartMutation, useCreateCartMutation } = cartApi;
