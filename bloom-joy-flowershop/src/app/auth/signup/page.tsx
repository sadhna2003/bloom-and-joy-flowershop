import SignUpForm from "@/components/auth/SignUpForm";
import Link from "next/link";
import React from "react";

const Page = () => {
  return (
    <main className="w-full">
      <section className="container max-w-md mx-auto my-10 p-6">
        <div className="grid gap-2 text-center">
          <h1 className="text-2xl font-semibold text-balance">
            Create your account
          </h1>
          <p className="text-sm text-muted-foreground">
            Join and discover fresh bouquets and gifts.
          </p>
        </div>
        <div className="mt-6 rounded-lg border bg-card p-4 md:p-6">
        <SignUpForm />
      </div>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link className="underline underline-offset-4" href="/auth/login">
          Sign in
        </Link>
      </p>
      </section>
    </main>
  );
};

export default Page;
