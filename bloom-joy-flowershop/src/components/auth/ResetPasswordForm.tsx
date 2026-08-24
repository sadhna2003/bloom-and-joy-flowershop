"use client";
import React from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import FormInput from "../formfields/FormInput";
import { toast } from "sonner";
import { Form } from "../ui/form";
import { useResetPasswordMutation } from "@/api/auth.service";

const formSchema = z
  .object({
    code: z.string().min(1, "Code is required"),
    password: z.string().min(6, "Password must be at least 6 characters long"),
    confirmPassword: z
      .string()
      .min(6, "Confirm Password must be at least 6 characters long"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type FormData = z.infer<typeof formSchema>;
const ResetPasswordForm = () => {
  const searchParams = useSearchParams();
  const code = searchParams.get("code") || "";
  const router = useRouter();
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code,
      password: "",
      confirmPassword: "",
    },
  });
  const [resetPassword, { isLoading }] = useResetPasswordMutation();
  const handleResetPassword = async (data: FormData) => {
    try {
      await resetPassword({
        password: data.password,
        passwordConfirmation: data.confirmPassword,
        code: data.code,
      }).unwrap();
      toast.success("Password reset successfully");
      router.push("/auth/login");
    } catch (error: any) {
      toast.error(
        error.data.error.message || "Reset password failed. Please try again."
      );
    }
  };
  const onSubmit = (data: FormData) => {
    handleResetPassword(data);
  };
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
        <FormInput
          name="password"
          label="New Password"
          type="password"
          placeholder="Enter your new password"
          required
        />
        <FormInput
          name="confirmPassword"
          label="Confirm Password"
          type="password"
          placeholder="Confirm your new password"
          required
        />
        <Button
          type="submit"
          disabled={isLoading}
          variant={"brand"}
          className="mt-2"
        >
          {isLoading ? "Resetting..." : "Reset Password"}
        </Button>
      </form>
    </Form>
  );
};

export default ResetPasswordForm;
