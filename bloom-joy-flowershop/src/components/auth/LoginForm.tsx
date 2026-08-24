"use client";
import React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Mail, Lock } from "lucide-react";
import Link from "next/link";
import { Form } from "../ui/form";
import FormInput from "../formfields/FormInput";
import { Button } from "../ui/button";
import { useDispatch, useSelector } from "react-redux";
import { useLoginMutation, useMeMutation } from "@/api/auth.service";
import { rehydrateAuth, setCredentials } from "@/utils/features/authSlice";
import { toast } from "sonner";
import { formatCartData, setCart } from "@/utils/features/cartSlice";
import {
  useCreateCartMutation,
  useUpdateCartMutation,
} from "@/api/cart.service";
const formSchema = z.object({
  email: z.email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type FormValues = z.infer<typeof formSchema>;

const mergeCartItems = (apiItems: any = [], localItems: any = []) => {
  const normalizeItem = apiItems.map((item: any) => {
    return {
      product_id: item.product_id,
      title: item.title,
      slug: item.slug,
      price: item.price,
      image: item.image,
      quantity: item.quantity,
    };
  });
  const merged = [...normalizeItem];

  for (const localItem of localItems) {
    const existing = merged.find((i) => i.product_id === localItem.product_id);
    if (existing) {
      // If quantities differ, adjust accordingly
      if (existing.quantity !== localItem.quantity) {
        // If local quantity > API quantity → increase
        if (localItem.quantity > existing.quantity) {
          existing.quantity = localItem.quantity;
        }
        // If local quantity < API quantity → decrease
        else if (localItem.quantity < existing.quantity) {
          existing.quantity = localItem.quantity;
        }
      }
    } else {
      merged.push(localItem);
    }
  }
  return merged;
};

const LoginForm = () => {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const isUserAuthenticated = useSelector(
    (state: any) => state.auth.isAuthenticated
  );

  const cart = useSelector((state: any) => state.cart);
  const dispatch = useDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const [me, { isLoading: isMeLoading }] = useMeMutation();
  const [updateCart, { isLoading: isCartLoading }] = useUpdateCartMutation();
  const [createCart, { isLoading: isCreateCartLoading }] =
    useCreateCartMutation();
  const router = useRouter();
  const handleLogin = async (data: FormValues) => {
    try {
      const res = await login({
        identifier: data.email,
        password: data.password,
      }).unwrap();
      // console.log(res, "res");
      const user = await me({ jwt: res.jwt }).unwrap();
      // Extract customer ID (if available)
      const customerId = user.customer?.id || null;
      const isAuthenticated = Boolean(customerId);
      // Create a copy of user without the 'customer' object
      const { customer, ...userWithoutCustomer } = user;

      // Get cart detail if available
      const {
        items = [],
        totalQuantity = 0,
        totalAmount = 0,
        documentId: cartId,
      } = user.customer?.cart ?? {};
      // const cartData = { items, totalQuantity, totalAmount };
      let cartData;
      // Add the customerId to the new object
      if (customerId) {
        if (!cartId) {
          //No cart on server, create a new cart from local Redux cart
          cartData = cart;
          // Format cart data for Strapi
          const formattedCartData = formatCartData(cartData, customerId);
          // Call createCart mutation
          const createdCartData = await createCart({
            data: formattedCartData,
            jwt: res.jwt,
          }).unwrap();
        } else {
          // Cart exists on backend → merge backend cart + local cart
          // Merge logic
          const mergedItems = mergeCartItems(items || [], cart.items || []);

          const mergedCart = {
            items: mergedItems,
            totalQuantity: mergedItems.reduce(
              (acc, item) => acc + item.quantity,
              0
            ),
            totalAmount: mergedItems.reduce(
              (acc, item) => acc + item.price * item.quantity,
              0
            ),
          };
          const newItems = formatCartData(mergedCart, customerId);
          // Update the backend cart
          await updateCart({
            cartId,
            data: newItems,
            jwt: res.jwt,
          }).unwrap();
          cartData = mergedCart;
        }
      } else {
        cartData = cart;
      }
      const currentUser = {
        ...userWithoutCustomer,
        customerId: customerId || undefined,
        cartId: cartId || undefined,
      };
      dispatch(
        setCredentials({
          user: currentUser,
          jwt: res.jwt,
          isAuthenticated: isAuthenticated,
        })
      );
      dispatch(setCart(cartData));
      toast.success("Login successful!");
      dispatch(rehydrateAuth());
      if (isUserAuthenticated) {
        router.push("/");
      } else {
        router.push("/complete-profile");
      }
    } catch (error: any) {
      toast.error(
        error?.data?.error?.message || "Login failed. Please try again."
      );
    }
  };
  const onSubmit = (data: FormValues) => {
    // console.log(data);
    handleLogin(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
        <FormInput
          name="email"
          label="Email"
          placeholder="Enter your email"
          type="email"
          required
          icon={<Mail className="w-4 h-4" />}
        />
        <FormInput
          name="password"
          label="Password"
          placeholder="Enter your password"
          type="password"
          required
          icon={<Lock className="w-4 h-4" />}
        />
        <Button
          type="submit"
          className="w-full mt-2"
          variant={"brand"}
          disabled={isLoading}
        >
          {isLoading ? "Signing in..." : "Sign in"}
        </Button>
        <Link
          href="/auth/forgot-password"
          className="text-sm text-right text-brand-accent hover:underline"
        >
          Forgot password?
        </Link>
      </form>
    </Form>
  );
};

export default LoginForm;
