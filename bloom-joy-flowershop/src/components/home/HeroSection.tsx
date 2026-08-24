"use client";
import Image from "next/image";
import React from "react";
import { Button } from "../ui/button";
import { Rose, Sparkles, Truck } from "lucide-react";
import Link from "next/link";

const highlights = [
  {
    title: "Same-day delivery",
    icon:<Truck className="fill-inherit text-inherit w-4 h-4" />
  },
  {
    title: "Fresh-cut guarantee",
    icon:<Sparkles className="fill-inherit text-inherit w-4 h-4" />
  },
  {
    title: "Eco-friendly sourcing",
    icon:<Rose className="fill-inherit text-inherit w-4 h-4" />
  }
]

const HeroSection = () => {
  return (
    <section className="bg-brand-muted min-h-[80vh]">
      <div className="container mx-auto max-w-7xl p-6 ">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center h-full lg:h-[80vh] gap-8 lg:gap-12">
          {/* content section */}
          <div className="flex flex-col justify-center items-start gap-6 h-full">
            <h1 className="text-4xl md:text-5xl font-bold text-balance">
              Send Flowers , Share Joy
            </h1>
            <p className="text-gray-600">
              Colorful arrangements that brighten every occasion—crafted fresh
              and delivered with care.
            </p>
            {/* buttons */}
            <div className="flex gap-4">
              <Link href="/#bouquetlist">
              <Button size={"lg"} variant={"brand"}>Shop Now</Button>
              </Link>
              <Button size={"lg"} variant={"brandSecondary"}>Learn More</Button>
            </div>

            {/* highlight */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
               {highlights.map((highlight, index) => (
                <div key={index} className="flex gap-3 items-center border fill-brand-primary text-brand-primary bg-white p-3 rounded-lg text-sm">
                  {highlight.icon}
                  <p className="text-black">{highlight.title}</p>
                </div>
               ))}
            </div>
          </div>

          {/* image section */}
          <div className="flex-1 grid grid-cols-3 gap-3">
            <div className="aspect-square rounded-lg bg-brand-secondary" />
            <div className="aspect-square rounded-lg bg-primary" />
            <div className="aspect-square rounded-lg bg-brand-accent" />
            <Image
              src="/img/hero-section.png"
              alt="Colorful bouquet"
              className="col-span-2 rounded-lg object-cover w-full h-full"
              width={500}
              height={500}
            />
            <div className="aspect-square rounded-lg bg-brand-secondary" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
