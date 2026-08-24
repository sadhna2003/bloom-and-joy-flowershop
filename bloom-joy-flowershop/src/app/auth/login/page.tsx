"use client";
import LoginForm from "@/components/auth/LoginForm";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { useSelector } from "react-redux";

const Page = () => {
  const isAutnenticated = useSelector(
    (state: any) => state.auth.isAuthenticated
  );

  const router = useRouter();
  useEffect(() => {
    if (isAutnenticated === true) {
       router.push("/");
    }
  }, [isAutnenticated, router]);
  return (
    <main className="w-full">
      <section className="container max-w-md mx-auto my-10 p-6">
        <div className="grid gap-2 text-center">
          <h1 className="text-2xl font-semibold text-balance">Welcome back</h1>
          <p className="text-sm text-muted-foreground">
            Sign in to continue shopping.
          </p>
        </div>
        <div className="mt-6 rounded-lg border bg-card p-4 md:p-6">
          <LoginForm />
        </div>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          New here?{" "}
          <Link className="underline underline-offset-4" href="/auth/signup">
            Create an account
          </Link>
        </p>
      </section>
    </main>
  );
};

export default Page;
