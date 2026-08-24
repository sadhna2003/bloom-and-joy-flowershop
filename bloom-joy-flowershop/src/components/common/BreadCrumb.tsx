"use client";
import { products } from "@/constants/product";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const BreadCrumb = ({ productName }: { productName?: string }) => {
  const path = usePathname();
  // console.log(path, "path");
  return (
    <section className="container mx-auto max-w-7xl px-6 my-10">
      <div className="flex flex-row gap-1 w-full justify-normal items-center text-base">
        <Link
          href="/"
          className="text-muted-foreground hover:text-brand-accent hover:underline"
        >
          Home
        </Link>
        <ChevronRight className="w-4 h-4 text-muted-foreground" />
        <p
          className="text-brand-accent font-medium"
        >
          {productName}
        </p>
      </div>
    </section>
  );
};

export default BreadCrumb;
