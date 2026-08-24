import CompleteProfileForm from "@/components/auth/CompleteProfileForm";
import React from "react";

const Page = () => {
  return (
    <main className="w-full">
      <section className="container max-w-md mx-auto my-10 p-6">
        <div className="grid gap-2 text-center">
          <h1 className="text-2xl font-semibold text-balance">
            Complete your profile
          </h1>
          <p className="text-sm text-muted-foreground">
            Add your delivery details so we can serve you better.
          </p>
        </div>
        <div className="mt-6 rounded-lg border bg-card p-4 md:p-6">
            <CompleteProfileForm />
        </div>
      </section>
    </main>
  );
};

export default Page;
