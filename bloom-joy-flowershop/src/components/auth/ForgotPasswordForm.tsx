"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useForgotPasswordMutation } from "@/api/auth.service";
import { Form } from "../ui/form";
import FormInput from "../formfields/FormInput";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { Mail } from "lucide-react";

const formSchema = z.object({
  email: z.email("Invalid email address"),
});
type FormData = z.infer<typeof formSchema>;
const ForgotPasswordForm = () => {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });
  const [forgotPassword, { isLoading , status }] = useForgotPasswordMutation();
  // console.log(status, "status");
  const handleForgotPassword = async (data: FormData) => {
    try {
      await forgotPassword({ email: data.email }).unwrap();
      form.reset();
      toast.success("Please check your email for the reset link.");
    } catch (error: any) {
      toast.error(
        error?.data?.message || "Something went wrong. Please try again."
      );
    }
  };

  const onSubmit = (data: FormData) => {
    handleForgotPassword(data);
  };
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
        {status !=="fulfilled" ? (
            <>
        <FormInput
          name="email"
          type="email"
          placeholder="Email"
          label="Email"
          icon={<Mail />}
        />
        <Button disabled={isLoading} type="submit" variant={"brand"}>
          {isLoading ? "Sending..." : "Send reset link"}
        </Button>
        </>
        ) : (
          <p className="text-sm text-green-600">If that email address is in our system, we have sent a password reset link to it.</p>
        )}
      </form>
    </Form>
  );
};

export default ForgotPasswordForm;
