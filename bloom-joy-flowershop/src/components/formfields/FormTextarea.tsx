import React from 'react'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "../ui/textarea";
const FormTextarea = ({
  name,
  label,
  placeholder,
  className,
  required = false,
  ...props
}: {
  name: string;
  label: string;
  placeholder: string;
  className?: string;
    required?: boolean;
}) => {
  return (
    <FormField
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          <FormLabel>{label}{required && <span className="text-destructive">*</span>}</FormLabel>
          <FormControl>
            <Textarea {...field} placeholder={placeholder} {...props} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

export default FormTextarea