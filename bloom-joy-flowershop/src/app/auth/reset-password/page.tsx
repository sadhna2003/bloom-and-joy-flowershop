import ResetPasswordForm from "@/components/auth/ResetPasswordForm";
import React from "react";

const Page = () => {
  return (
    <main className="w-full">
      <section className="container max-w-md mx-auto my-10 p-6">
        <div className="grid gap-2 text-center">
          <h1 className="text-2xl font-semibold text-balance">
            Set a new password
          </h1>
          <p className="text-sm text-muted-foreground">
            Enter your new password to finish resetting.
          </p>
        </div>
        <div className="mt-6 rounded-lg border bg-card p-4 md:p-6">
          <ResetPasswordForm />
        </div>
      </section>
    </main>
  );
};

export default Page;
