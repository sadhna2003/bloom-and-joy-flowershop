"use client";
import React, { use } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Form } from "../ui/form";
import FormInput from "../formfields/FormInput";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { useChangePasswordMutation } from "@/api/auth.service";
import { useDispatch, useSelector } from "react-redux";
import { clearCredentials, rehydrateAuth } from "@/utils/features/authSlice";
const formSchema = z
  .object({
    currentPassword: z
      .string()
      .min(6, "Password must be at least 6 characters"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    passwordConfirmation: z
      .string()
      .min(6, "Password must be at least 6 characters"),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: "Passwords do not match",
    path: ["passwordConfirmation"],
  });

type FormValues = z.infer<typeof formSchema>;
export const ChangePasswordForm = () => {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentPassword: "",
      password: "",
      passwordConfirmation: "",
    },
  });
  const [changePassword, { isLoading }] = useChangePasswordMutation();
  const jwt = useSelector((state: any) => state.auth.jwt);
  const dispatch = useDispatch();
  const router = useRouter();
  const handleChangePassword = async (data: FormValues) => {
    try {
      await changePassword({
        currentPassword: data.currentPassword,
        password: data.password,
        jwt,
      }).unwrap();
      dispatch(clearCredentials());
      dispatch(rehydrateAuth());
      toast.success("Password changed successfully!");
      router.push("/");
    } catch (error: any) {
      toast.error(
        error.data.error.message || "Change password failed. Please try again."
      );
    }
  };
  const onSubmit = (data: FormValues) => {
    // console.log(data);
    handleChangePassword(data);
  };
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
        <FormInput
          name="currentPassword"
          type="password"
          label="Current Password"
          placeholder="Enter current password"
        />
        <FormInput
          name="password"
          type="password"
          label="New Password"
          placeholder="Enter new password"
        />
        <FormInput
          name="passwordConfirmation"
          type="password"
          label="Confirm New Password"
          placeholder="Confirm new password"
        />
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full"
          variant="brand"
        >
          {isLoading ? "Changing..." : "Change Password"}
        </Button>
        <p className="text-sm text-muted-foreground">After changing your password, you will be logged out.</p>
      </form>
    </Form>
  );
};
