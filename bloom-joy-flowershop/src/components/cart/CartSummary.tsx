import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import OrderConfirmDialog from "../common/OrderConfirmDialog";
import { useCreateOrderMutation } from "@/api/order.service";
import { toast } from "sonner";
import { formatCartData, setCart } from "@/utils/features/cartSlice";
import { useUpdateCartMutation } from "@/api/cart.service";
const CartSummary = () => {
  const { totalAmount, totalQuantity, items } = useSelector(
    (state: any) => state.cart
  );
  const user = useSelector((state: any) => state.auth.user);
  const dispatch = useDispatch();
  const jwt = useSelector((state: any) => state.auth.jwt);
  const [openDialog, setOpenDialog] = useState(false);
  const isUserLoggedIn = useSelector(
    (state: any) => state.auth.isAuthenticated
  );

  const handleCheckout = () => {
    setOpenDialog(true);
  };
  const [createOrder, { isLoading }] = useCreateOrderMutation();
  const [updateCart, { isLoading: isCartLoading }] = useUpdateCartMutation();
  const handleOrder = async () => {
    const cartId = user?.cartId;
    const customerId = user?.customerId;
    const data = {
      items: [],
      totalAmount: 0,
      totalQuantity: 0,
    };
    const formattedCartData = formatCartData(data, customerId);
    try {
      const cleanedItems = items.map(
        ({ slug, image, id, ...rest }: any) => rest
      );
      const customerOrder = {
        payment_status: "pending",
        order_items: cleanedItems,
        totalAmount: totalAmount,
        totalQuantity: totalQuantity,
        customer: customerId,
        order_date: new Date().toISOString(),
      };
      await createOrder({ data: customerOrder, jwt: jwt }).unwrap();
      await updateCart({
        cartId,
        data: formattedCartData,
        jwt: jwt,
      }).unwrap();
      dispatch(setCart(data));
      setOpenDialog(false);
      toast.success("Order created successfully!");
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    }
  };
  return (
    <>
      <Card className="aspect-square">
        <CardHeader>
          <CardTitle>Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1">
          <div className="flex items-center justify-between">
            <span>Subtotal</span>
            <span className="font-medium">₹ {totalAmount.toFixed(2)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Total Qauntity</span>
            <span className="font-medium">{totalQuantity}</span>
          </div>
          <div className="flex items-center justify-between opacity-70">
            <span>Delivery</span>
            <span>Calculated at checkout</span>
          </div>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button variant={"brand"} onClick={handleCheckout}>
            Checkout
          </Button>
          <p className="text-xs opacity-70 text-center">
            You'll complete your order securely. Orders are managed in Strapi.
          </p>
        </CardFooter>
      </Card>

      <OrderConfirmDialog
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        isUserLoggedIn={isUserLoggedIn}
        handleOrder={handleOrder}
        isLoading={isLoading}
      />
    </>
  );
};

export default CartSummary;
