import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";
import React from "react";

const Page = () => {
  return (
    <main className="w-full">
      <section className="container max-w-md mx-auto my-10 p-6">
        <div className="grid gap-2 text-center">
          <h1 className="text-2xl font-semibold text-balance">
            Forgot your password?
          </h1>
          <p className="text-sm text-muted-foreground">
            We’ll send a secure link to reset it.
          </p>
        </div>
        <div className="mt-6 rounded-lg border bg-card p-4 md:p-6">
          <ForgotPasswordForm />
        </div>
      </section>
    </main>
  );
};

export default Page;
