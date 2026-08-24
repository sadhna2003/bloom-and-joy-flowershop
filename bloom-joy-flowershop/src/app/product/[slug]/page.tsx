"use client";
import React, { use } from "react";
import BreadCrumb from "@/components/common/BreadCrumb";
import ProductDetail from "@/components/product/ProductDetail";
import { useGetProductDetailQuery } from "@/api/product.service";
import { Spinner } from "@/components/ui/spinner";

const Page = ({ params }: { params: Promise<{ slug: string }> }) => {
  // Unwrap the params promise
  const unwrappedParams = use(params);
  const slug = unwrappedParams.slug;
  const { data: productDetail, isLoading } = useGetProductDetailQuery(slug);
  // console.log(productDetail, "productDetail");
  if (isLoading) {
    return (
      <main className="w-full">
        <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
          <Spinner className="text-brand-primary w-10 h-10" />
        </div>
      </main>
    );
  }
  const product = productDetail.data[0] || null;
  return (
    <main className="w-full">
      <BreadCrumb productName={product?.title} />
      <ProductDetail data={product} />
    </main>
  );
};

export default Page;
