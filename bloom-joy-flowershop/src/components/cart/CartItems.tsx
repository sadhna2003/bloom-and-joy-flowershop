"use client";
import Image from "next/image";
import React, { use, useState } from "react";
import { Button } from "../ui/button";
import { Minus, Plus, X } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/utils/store";
import { useDispatch } from "react-redux";
import {
  addItem,
  removeItem,
  removeAll,
  removePartialcularItem,
} from "@/utils/features/cartSlice";
import { NewProduct } from "@/constants/product";

const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const CartItems = () => {
  const { items } = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();
  const clearCart = () => {
    dispatch(removeAll());
  };
  return (
    <div className="flex-1 space-y-3 w-full border rounded-xl p-6">
      {items.length > 0 ? (
        <>
          {items.map((product: NewProduct) => (
            <CartItem key={product.product_id} data={product} />
          ))}
        </>
      ) : (
        <div className="text-lg text-muted-foreground text-balance flex items-center justify-center mt-6">
          Your cart is empty. Flowers are waiting to make someone smile!
        </div>
      )}

      <div className="flex flex-row gap-4 w-full items-center justify-end">
        <Button variant={"outline"} onClick={clearCart}>
          Clear Cart
        </Button>
      </div>
    </div>
  );
};

export default CartItems;

export const CartItem = ({ data }: { data: NewProduct }) => {
  const imgUrl = imageBaseUrl + data.image[0].url;
  const dispatch = useDispatch();
  const quantity = useSelector(
    (state: RootState) =>
      state.cart.items.find((item) => item.product_id === data.product_id)
        ?.quantity || 0
  );

  const incrementCartCount = () => {
    dispatch(addItem(data)); // <-- add to cart using Redux
  };

  const decrementCartCount = () => {
    // You can later create a removeItem action if you want decrement support
    dispatch(removeItem(data.product_id));
  };

  const removeFromCart = () => {
    dispatch(removePartialcularItem(data.product_id));
  };
  return (
    <div className="flex flex-col lg:flex-row gap-4 w-full items-center justify-between">
      <div className="flex flex-row gap-4 w-full items-center justify-normal">
        <div className="w-24 h-24">
          <Image
            src={imgUrl || "/img/sunshine.webp"}
            alt="Flower"
            width={500}
            height={500}
            className="w-24 h-24 object-cover object-center rounded-xl"
          />
        </div>
        <div className="flex flex-col gap-1 justify-center items-start h-full">
          <h2 className="text-lg font-medium">{data.title}</h2>
          <p className="text-muted-foreground">₹ {data.price}</p>
        </div>
      </div>
      <div className="flex flex-row gap-4 w-full items-center justify-end">
        <div className="flex gap-2 items-center bg-brand-muted rounded-xl">
          <Button variant={"brandMuted"} onClick={decrementCartCount}>
            <Minus />
          </Button>
          <span className="w-4 text-center">{quantity}</span>
          <Button variant={"brandMuted"} onClick={incrementCartCount}>
            <Plus />
          </Button>
        </div>
        {/* remove button */}
        <Button variant={"outline"} onClick={removeFromCart}>
          <X />
        </Button>
      </div>
    </div>
  );
};
