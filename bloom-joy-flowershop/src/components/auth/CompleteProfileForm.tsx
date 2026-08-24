"use client";
import React, { useEffect } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Phone,
  MapPinOff as MapPinHouse,
  MapPinned,
} from "lucide-react";
import { Form } from "../ui/form";
import FormInput from "../formfields/FormInput";
import { Button } from "../ui/button";
import FormSelect from "../formfields/FormSelect";
import { useDispatch, useSelector } from "react-redux";
import { useMeMutation, useProfileMutation } from "@/api/auth.service";
import { setCredentials } from "@/utils/features/authSlice";
import { toast } from "sonner";
const ProfileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email("Enter a valid email"),
  phone: z.string().min(10, "Enter a valid phone number"),
  address: z.string().min(5, "Enter a valid address"),
  country: z.string().min(2, "Enter a valid country"),
  state: z.string().min(2, "Enter a valid state"),
  city: z.string().min(2, "Enter a valid city"),
});

type ProfileValues = z.infer<typeof ProfileSchema>;

const countryOptions = [{ value: "India", label: "India" }];
const stateOptions = [{ value: "Gujarat", label: "Gujarat" }];
const cityOptions = [{ value: "Ahmedabad", label: "Ahmedabad" }];
const CompleteProfileForm = () => {
  const form = useForm<ProfileValues>({
    resolver: zodResolver(ProfileSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      country: "",
      state: "",
      city: "",
    },
  });
  const user = useSelector((state: any) => state.auth.user || {});
  const token = useSelector((state: any) => state.auth.jwt);
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
  const dispatch = useDispatch();
  const [profile, { isLoading }] = useProfileMutation();
  const [me, { isLoading: isMeLoading }] = useMeMutation();
  const router = useRouter();
  useEffect(() => {
    if (user) {
      form.setValue("name", user.username || "");
      form.setValue("email", user.email || "");
    }
  }, [user, form]);

  const handleProfile = async (data: ProfileValues) => {
    try {
      await profile({ data, jwt: token }).unwrap();
      // console.log("Profile updated successfully:", response);
      const userData = await me({ jwt: token }).unwrap();
      const customerId = userData.customer?.id || null;
      const isUserAuthenticated = Boolean(customerId);
      
      const {customer , ...userWithoutCustomer} = userData;
      const currentUser = {
        ...userWithoutCustomer,
        customerId: customerId || undefined,
      };
      dispatch(
        setCredentials({
          user: currentUser,
          jwt: token,
          isAuthenticated: isUserAuthenticated,
        })
      );
      toast.success("Profile updated successfully!");
      // console.log("Fetched user data:", userData);
      router.push("/");
    } catch (error: any) {
      toast.error(
        error.data.error.message ||
          "Failed to update profile. Please try again."
      );
    }
  };
  const onSubmit = (data: ProfileValues) => {
    // console.log(data);
    handleProfile(data);
  };

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/"); // replace instead of push to avoid history stack issues
    }
  }, [isAuthenticated, router]);
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
        {/* {JSON.stringify(form.formState.errors)} */}
        <FormInput
          name="name"
          label="Full Name"
          placeholder="Enter your full name"
          type="text"
          required
          icon={<User className="w-4 h-4" />}
          disabled
        />
        <FormInput
          name="email"
          label="Email"
          placeholder="Enter your email"
          type="email"
          required
          icon={<Mail className="w-4 h-4" />}
          disabled
        />
        <FormInput
          name="phone"
          label="Phone Number"
          placeholder="Enter your phone number"
          type="tel"
          required
          icon={<Phone className="w-4 h-4" />}
        />
        <FormInput
          name="address"
          label="Address"
          placeholder="Enter your address"
          type="text"
          required
          icon={<MapPinned className="w-4 h-4" />}
        />

        <FormSelect
          name="city"
          label="City"
          placeholder="Select your city"
          options={cityOptions}
          required
        />
        <FormSelect
          name="state"
          label="State"
          placeholder="Select your state"
          options={stateOptions}
          required
        />

        <FormSelect
          name="country"
          label="Country"
          placeholder="Select your country"
          options={countryOptions}
          required
        />
        <Button
          type="submit"
          className="w-full mt-2"
          variant={"brand"}
          disabled={isLoading}
        >
          {isLoading ? "Submitting..." : "Submit"}
          {/* Submit */}
        </Button>
      </form>
    </Form>
  );
};

export default CompleteProfileForm;
