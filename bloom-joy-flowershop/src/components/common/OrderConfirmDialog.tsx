import React from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import Link from "next/link";
import { buttonVariants } from "../ui/button";
const OrderConfirmDialog = ({
  openDialog,
  setOpenDialog,
  isUserLoggedIn,
  isLoading,
  handleOrder
}: {
  openDialog: boolean;
  setOpenDialog: React.Dispatch<React.SetStateAction<boolean>>;
  isUserLoggedIn: boolean;
  isLoading: boolean;
  handleOrder: () => void
}) => {
  return (
    <AlertDialog open={openDialog} onOpenChange={setOpenDialog}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {isUserLoggedIn ? "Confirm Your Order" : "Login Required"}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {isUserLoggedIn
              ? "Please confirm to place your order. Once confirmed, your order will be processed immediately."
              : "You need to log in before placing an order. Please log in to continue with your purchase."}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          {isUserLoggedIn ? (
            <AlertDialogAction onClick={handleOrder} className={buttonVariants({ variant: "brand" })}>Confirm</AlertDialogAction>
          ) : (
            <Link href="/auth/login">
              <AlertDialogAction className={buttonVariants({ variant: "brandSecondary" })}>Login</AlertDialogAction>
            </Link>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default OrderConfirmDialog;
