"use client";
import React, { useState } from "react";
import { Button } from "../ui/button";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/utils/store";
import { addItem, removeItem } from "@/utils/features/cartSlice";
import { NewProduct, Product } from "@/constants/product";
const CartButton = ({ data }: { data: NewProduct }) => {
 const dispatch = useDispatch();
  const quantity = useSelector(
    (state: RootState) =>
      state.cart.items.find((item) => item.product_id === data.product_id)?.quantity || 0
  );

  const incrementCartCount = () => {
    dispatch(addItem(data)); // <-- add to cart using Redux
  };

  const decrementCartCount = () => {
    // You can later create a removeItem action if you want decrement support
    dispatch(removeItem(data.product_id));
  };

  return (
    <>
      {quantity > 0 ? (
        <div className="flex gap-2 items-center font-medium justify-between">
          <div className="flex gap-2 items-center bg-brand-muted rounded-xl">
            <Button variant={"brandMuted"} onClick={decrementCartCount}>
              <Minus />
            </Button>
            <span className="w-4 text-center">{quantity}</span>
            <Button variant={"brandMuted"} onClick={incrementCartCount}>
              <Plus />
            </Button>
          </div>
          <Link href="/cart">
            <Button variant={"brand"}>Go to Cart</Button>
          </Link>
        </div>
      ) : (
        <Button
          variant={"brand"}
          className="w-full"
          onClick={incrementCartCount}
          disabled={data.stock === 0}
        >
          <ShoppingCart />
          Add to Cart
        </Button>
      )}
    </>
  );
};

export default CartButton;
