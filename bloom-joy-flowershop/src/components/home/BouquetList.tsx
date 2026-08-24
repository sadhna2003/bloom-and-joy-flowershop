"use client";
import React, { use, useEffect, useState } from "react";
import FlowerCard from "../common/FlowerCard";
import { NewProduct, products } from "@/constants/product";
import { useGetProductsQuery } from "@/api/product.service";
import { Spinner } from "../ui/spinner";

export const BoquetList = () => {
  const { data, isLoading, isError, status } = useGetProductsQuery();
  const [productlist, setProductlist] = useState([]);
  useEffect(() => {
    if (data && !isLoading) {
      setProductlist(data.data);
    }
  }, [data, isLoading]);
  return (
    <section className="container mx-auto max-w-7xl p-6 my-10" id="bouquetlist">
      <h2 className="text-2xl md:text-3xl font-bold text-balance mb-6">
        Fresh Pick
      </h2>
      {isLoading ? (
        <div className="flex items-center justify-center min-h-44">
          <Spinner className="text-brand-primary w-10 h-10" />
        </div>
      ) : !isLoading && data?.data.length === 0 ? (
        <div className="flex items-center justify-center min-h-44 text-xl">
          <p className="text-muted-foreground">No products found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {productlist.map((product:NewProduct) => (
            <FlowerCard key={product.product_id} data={product} />
          ))}
        </div>
      )}
    </section>
  );
};
