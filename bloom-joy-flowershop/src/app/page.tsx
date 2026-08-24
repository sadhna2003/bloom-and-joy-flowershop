"use client";
import { BoquetList } from "@/components/home/BouquetList";
import HeroSection from "@/components/home/HeroSection";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
export default function Home() {
  const router = useRouter();
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
  const token = localStorage.getItem("jwt");
  useEffect(() => {
    if (!isAuthenticated && token) {
      router.replace("/complete-profile");
    } else if (!token) {
      router.replace("/");
    } else {
      router.replace("/");
    }
  }, [isAuthenticated, router]);
  return (
    <main className="w-full">
      <HeroSection />
      <BoquetList />
    </main>
  );
}
