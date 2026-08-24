import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { PATH } from "./constant";
const baseUrl = process.env.NEXT_PUBLIC_BASE_API_URL;

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: baseUrl,
  }),
  endpoints: (builder) => ({
    login: builder.mutation<any, { identifier: string; password: string }>({
      query: (credentials) => ({
        url: PATH.LOGIN,
        method: "POST",
        body: credentials,
      }),
    }),
    signup: builder.mutation<
      any,
      { username: string; email: string; password: string }
    >({
      query: (userInfo) => ({
        url: PATH.SIGNUP,
        method: "POST",
        body: userInfo,
      }),
    }),
    profile: builder.mutation<any, { data: any; jwt: string }>({
      query: ({ data, jwt }) => ({
        url: PATH.PROFILE,
        method: "POST",
        headers: { Authorization: `Bearer ${jwt}` },
        body: { data },
      }),
    }),
    me: builder.mutation<any, { jwt: string }>({
      query: ({ jwt }) => ({
        url: `${PATH.ME}?populate[customer][populate][cart][populate][items][populate]=image`,
        method: "GET",
        headers: { Authorization: `Bearer ${jwt}` },
      }),
    }),
    changePassword: builder.mutation<
      any,
      { currentPassword: string; password: string; jwt: string }
    >({
      query: ({ currentPassword, password, jwt }) => ({
        url: PATH.CHANGE_PASSWORD,
        method: "POST",
        headers: { Authorization: `Bearer ${jwt}` },
        body: { currentPassword, password, passwordConfirmation: password },
      }),
    }),
    forgotPassword: builder.mutation<any, { email: string }>({
      query: ({ email }) => ({
        url: PATH.FORGOT_PASSWORD,
        method: "POST",
        body: { email },
      }),
    }),
    resetPassword: builder.mutation<
      any,
      { password: string; passwordConfirmation: string; code: string }
    >({
      query: ({ password, passwordConfirmation, code }) => ({
        url: PATH.RESET_PASSWORD,
        method: "POST",
        body: { password, passwordConfirmation, code },
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useSignupMutation,
  useProfileMutation,
  useMeMutation,
  useChangePasswordMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
} = authApi;
