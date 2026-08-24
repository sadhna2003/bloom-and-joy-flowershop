import React from "react";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "../ui/input";
const FormInput = ({
  name,
  label,
  placeholder,
  type = "text",
  className,
  required = false,
  icon,
  ...props
}: {
  name: string;
  label: string;
  placeholder: string;
  type?: string;
  className?: string;
  required?: boolean;
  icon?: React.ReactNode;
  [key: string]: any;
}) => {
  return (
    <FormField
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          <FormLabel>
            {label}
            {required && <span className="text-destructive">*</span>}
          </FormLabel>
          <FormControl>
            <div className="flex gap-3 justify-normal items-center">
              {icon && <div className="text-muted-foreground">{icon}</div>}
              <Input
                {...field}
                placeholder={placeholder}
                type={type}
                {...props}
              />
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FormInput;
