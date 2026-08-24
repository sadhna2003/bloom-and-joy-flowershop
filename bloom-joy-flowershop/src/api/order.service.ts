import { fetchBaseQuery ,createApi} from "@reduxjs/toolkit/query/react";
import { PATH } from "./constant";
const baseUrl = process.env.NEXT_PUBLIC_BASE_API_URL;

export const orderApi = createApi({
    reducerPath: "orderApi",
    baseQuery: fetchBaseQuery({
        baseUrl: baseUrl,
    }),
    endpoints: (builder) => ({
        createOrder: builder.mutation<any, { data: any; jwt: string }>({
            query: ({ data, jwt }) => ({
                url: PATH.ORDER,
                method: "POST",
                headers: { Authorization: `Bearer ${jwt}` },
                body: { data: data }, // pass updated cart object
            }),
        }),
    }),
});

export const { useCreateOrderMutation } = orderApi;