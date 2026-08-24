import { NewProduct, ProductDetailComponent } from "@/constants/product";
import { Truck } from "lucide-react";
import Image from "next/image";
import React, { useMemo } from "react";
import CartButton from "../common/CartButton";
const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const ProductDetail = ({ data }: { data: NewProduct }) => {
  const flowers: ProductDetailComponent = useMemo(() => {
    const flowers = data?.productdetailComponents.filter(
      (component) => component.__component === "section.product-composition"
    );
    return flowers[0];
  }, [data]);

  const totalStems = useMemo(() => {
    const stems = flowers.details.reduce(
      (acc, flower) => acc + flower.count,
      0
    );
    return stems;
  }, [flowers]);

  const imgUrl = imageBaseUrl + data.image[0].url;
  return (
    <section className="container mx-auto max-w-7xl px-6 my-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex-1">
          <Image
            src={imgUrl || "/img/sunshine.webp"}
            alt={data?.title || "Flower"}
            width={500}
            height={500}
            className="aspect-square object-cover object-center rounded-xl"
          />
        </div>
        <div className="flex-1 space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-balance">
            {data?.title}
          </h2>
          <p className="font-semibold text-lg md:text-xl">₹ {data?.price}</p>
          <p className="text-muted-foreground leading-relaxed text-lg font-normal text-pretty">
            {data?.product_description}
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex-1 border rounded-xl p-4">
              <p className="font-normal text-muted-foreground">
                Available Quantity
              </p>
              <p className={["font-medium", data?.stock === 0 && "text-brand-secondary"].join(" ")}>{data?.stock === 0 ? "Out of Stock" : data?.stock}</p>
            </div>
            <div className="flex-1 border rounded-xl p-4">
              <div className="font-normal text-muted-foreground flex gap-2 items-center">
                <Truck className="fill-brand-primary text-brand-primary w-4 h-4" />{" "}
                <span> Delivery Time </span>
              </div>
              <p className="font-medium">{data?.devliveryTime}</p>
            </div>
          </div>

          {/* flowers info */}
          <div className="flex-1">
            <h2 className="text-xl font-semibold mb-2">Bouquet composition</h2>
            <ul className="list-disc list-inside">
              {flowers.details.map((flower, index) => (
                <li
                  key={index}
                  className="flex gap-2 justify-between font-medium text-muted-foreground"
                >
                  <p className="">{flower.name}</p>
                  <p className="text-foreground"> x {flower.count}</p>
                </li>
              ))}
            </ul>
            <div className="mt-2">
              Total stems: <span className="font-semibold">{totalStems}</span>
            </div>
          </div>

          {/* Add to Carts */}

          <div className="flex-1 w-32">
            {data && <CartButton data={data} />}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;
