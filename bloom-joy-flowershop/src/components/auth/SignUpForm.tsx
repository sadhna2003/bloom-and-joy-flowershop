"use client";
import React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Mail, Lock, User } from "lucide-react";
import { Form } from "../ui/form";
import FormInput from "../formfields/FormInput";
import { Button } from "../ui/button";
import { useSignupMutation } from "@/api/auth.service";
import { toast } from "sonner";

const formSchema = z
  .object({
    username: z.string().min(2, "Username must be at least 2 characters"),
    email: z.email("Enter a valid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Confirm your password"),
  })
  .refine((vals) => vals.password === vals.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type SignUpValues = z.infer<typeof formSchema>;
const SignUpForm = () => {
  const form = useForm<SignUpValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });
  const router = useRouter();
  const [signup , { isLoading }] = useSignupMutation();
  const handleSignup = async (data: SignUpValues) => {
    try {
      const res = await signup({
        username: data.username,
        email: data.email,
        password: data.password,
      }).unwrap();
      toast.success("Account created successfully!");
      // console.log(res,"res");
      router.push("/auth/login");
    } catch (error:any) {
      // console.log(error);
      toast.error(error.data.error.message || "Signup failed. Please try again.");
    }
  };
  const onSubmit = (data: SignUpValues) => {
    // console.log(data);
    handleSignup(data);
  };
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
        <FormInput
          name="username"
          label="Username"
          placeholder="Enter your username"
          required
          icon={<User className="w-4 h-4" />}
        />
        <FormInput
          name="email"
          label="Email"
          placeholder="Enter your email"
          type="email"
          required
          icon={<Mail className="w-4 h-4" />}
        />
        <FormInput
          name="password"
          label="Password"
          placeholder="Enter your password"
          type="password"
          required
          icon={<Lock className="w-4 h-4" />}
        />
        <FormInput
          name="confirmPassword"
          label="Confirm Password"
          placeholder="Confirm your password"
          type="password"
          required
          icon={<Lock className="w-4 h-4" />}
        />
        <Button type="submit" className="w-full mt-2" variant={"brand"} disabled={isLoading}>
          {isLoading ? "Creating account..." : "Create account"}
          {/* Create account */}
        </Button>
      </form>
    </Form>
  );
};

export default SignUpForm;
