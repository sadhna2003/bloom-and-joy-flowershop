import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "../ui/button";
import { User2 } from "lucide-react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { clearCredentials, rehydrateAuth } from "@/utils/features/authSlice";
import { useRouter } from "next/navigation";
import { useUpdateCartMutation } from "@/api/cart.service";
import { toast } from "sonner";
import { formatCartData } from "@/utils/features/cartSlice";
const AuthDropdown = ({
  isAuthenticated,
  user,
}: {
  isAuthenticated: boolean;
  user: any;
}) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const cart = useSelector((state: any) => state.cart);
  const jwt = useSelector((state: any) => state.auth.jwt);

  const [updateCart, { isLoading: isCartLoading }] = useUpdateCartMutation();
  const handleLogout = async () => {
    try {
      const cartId = user?.cartId;
      const customerId = user?.customerId;

      // Only update if we have a cartId and items in local cart
      if (cartId && cart.items.length > 0 && customerId) {
        const formattedCartData = formatCartData(cart, customerId);

        await updateCart({
          cartId,
          data: formattedCartData,
          jwt: jwt,
        }).unwrap();
      }
      // Clear auth state
      dispatch(clearCredentials());
      dispatch(rehydrateAuth());

      toast.success("Logged out successfully!");
      router.push("/");
    } catch (error: any) {
      console.error("Error updating cart before logout:", error);
      toast.error("Something went wrong while saving your cart.");
      // Still proceed with logout even if cart update fails
      dispatch(clearCredentials());
      dispatch(rehydrateAuth());
      router.push("/");
    }
  };

  return (
    <DropdownMenu key={isAuthenticated ? "auth" : "guest"}>
      <DropdownMenuTrigger className="bg-brand-primary rounded-full p-2">
        <User2 className="w-6 h-6 text-black" />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        {isAuthenticated && (
          <div className="space-y-1 p-2 text-muted-foreground text-sm text-balance">
            <p className="">{user.username}</p>
            <p className="">{user.email}</p>
          </div>
        )}
        <DropdownMenuSeparator />
        {isAuthenticated ? (
          <>
            <Link href="/auth/change-password">
              <DropdownMenuItem>Change Password</DropdownMenuItem>
            </Link>
            <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
          </>
        ) : (
          <>
            <Link href="/auth/login">
              <DropdownMenuItem>Login</DropdownMenuItem>
            </Link>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default AuthDropdown;
