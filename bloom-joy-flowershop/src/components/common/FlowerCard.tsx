"use client";
import React from "react";
import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import Image from "next/image";
import CartButton from "./CartButton";
import { NewProduct, Product } from "@/constants/product";
import { Badge } from "../ui/badge";
import Link from "next/link";
const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const FlowerCard = ({ data }: { data: NewProduct }) => {
  
  const imgUrl = imageBaseUrl + data.image[0].url;
  return (
    <Card className="pt-0">
      <Link
        href={`/product/${data.slug}`}
        className="w-full h-full relative group"
      >
        {data?.tag && (
          <Badge variant={"cart"} className="absolute top-2 left-2 z-10">
            {data.tag}
          </Badge>
        )}
        {data?.stock === 0 && (
         <div className="h-[350] absolute flex items-center justify-center top-0 left-0 w-full bg-black/50 font-medium text-xl text-white rounded-t-xl">
            Out of stock
         </div>
        )}
        <Image
          src={imgUrl || "/img/sunshine.webp"}
          alt="Flower"
          width={500}
          height={500}
          className="w-full h-full max-h-[350px] object-cover object-center rounded-t-xl group-hover:opacity-60 transition-all duration-300 ease-in-out"
        />
      </Link>
      <CardContent className="p-2">
        <CardHeader>
          <CardTitle>{data.title}</CardTitle>
          {/* <CardDescription>
             Colorful arrangements that brighten every occasion—crafted fresh and delivered with care.
           </CardDescription> */}
        </CardHeader>
        <CardFooter>
          <CardAction className="flex flex-col gap-4 w-full">
            <p className="text-muted-foreground font-normal">₹{data.price}</p>
            <div className="mt-auto w-full">
              <CartButton data={data} />
            </div>
          </CardAction>
        </CardFooter>
      </CardContent>
    </Card>
  );
};

export default FlowerCard;
