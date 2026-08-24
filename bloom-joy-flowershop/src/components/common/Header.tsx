"use client";
import { Flower, ShoppingCart } from "lucide-react";
import React from "react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import Link from "next/link";
import { Playwrite_NZ } from "next/font/google";
import { useSelector } from "react-redux";
import AuthDropdown from "./AuthDropdown";

const playwrite = Playwrite_NZ({
  weight: "400",
});
export const Header = () => {
  const { totalQuantity } = useSelector((state: any) => state.cart);
  const isAuthenticated = useSelector(
    (state: any) => state.auth.isAuthenticated
  );
  const user = useSelector((state: any) => state.auth.user);
  return (
    <header className="z-50 bg-white/10 backdrop-blur-md py-2 border-b shadow-2xs sticky top-0">
      <div className="container max-w-7xl px-6 mx-auto flex flex-row justify-between items-center">
        {/* logo and brand name */}
        <Link href="/" className="flex gap-4 items-center">
          <div className="h-12 w-12 md:w-16 md:h-16 rounded-full p-2 md:p-4 bg-brand-primary flex items-center justify-center">
            <Flower className="md:w-14 md:h-14 w-10 h-10 fill-brand-primary text-white" />
          </div>
          <p
            className={[
              "text-2xl xl:text-3xl font-bold",
              playwrite.className,
            ].join(" ")}
          >
            Bloom & Joy
          </p>
        </Link>
        <div className="flex gap-4 items-center">
          {/* cart button */}
          <Link href="/cart" className="relative">
            <Button variant={"brand"}>
              <ShoppingCart className="w-6 h-6 fill-black text-black" />
            </Button>
            <Badge
              className="absolute -top-2 -right-2 rounded-full"
              variant={"cart"}
            >
              {totalQuantity}
            </Badge>
          </Link>
          {/* auth */}
          <AuthDropdown isAuthenticated={isAuthenticated} user={user} />
        </div>
      </div>
    </header>
  );
};
