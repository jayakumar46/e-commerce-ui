"use client";

import { CartItemsType, ShippingFormInputs } from "@/types";
import { ArrowRight, Trash2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import ShippingForm from "../components/ShippingForm";
import { useState } from "react";
import PaymentForm from "../components/PaymentForm";
import Image from "next/image";
import useCartStore from "@/stores/cartStore";

const steps = [
  {
    id: 1,
    title: "Shopping Cart",
  },
  {
    id: 2,
    title: "Shipping Address",
  },
  {
    id: 3,
    title: "Payment Method",
  },
];

// const cartItems: CartItemsType = [
//   {
//     id: 1,
//     name: "Product Name 1",
//     shortDescription:
//       "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut! Necessitatibus dolorem similique asperiores adipisci exercitationem?",
//     description:
//       "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut!",
//     price: 299.36,
//     sizes: ["S", "M", "L", "XL", "XXL"],
//     colors: ["gray", "purple", "green"],
//     images: {
//       gray: "/products/1g.png",
//       purple: "/products/1p.png",
//       green: "/products/1gr.png",
//     },
//     quantity: 1,
//     selectedSize: "M",
//     selectedColor: "gray",
//   },
//   {
//     id: 2,
//     name: "Product Name 2",
//     shortDescription:
//       "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut! Necessitatibus dolorem similique asperiores adipisci exercitationem?",
//     description:
//       "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut!",
//     price: 399.12,
//     sizes: ["S", "M", "L", "XL", "XXL"],
//     colors: ["gray", "green"],
//     images: {
//       gray: "/products/2g.png",
//       green: "/products/2gr.png",
//     },
//     quantity: 1,
//     selectedSize: "L",
//     selectedColor: "gray",
//   },
//   {
//     id: 3,
//     name: "Product Name 3",
//     shortDescription:
//       "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut! Necessitatibus dolorem similique asperiores adipisci exercitationem?",
//     description:
//       "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut!",
//     price: 359.11,
//     sizes: ["S", "M", "L", "XL", "XXL"],
//     colors: ["blue", "black", "green"],
//     images: {
//       blue: "/products/3b.png",
//       black: "/products/3bl.png",
//       green: "/products/3gr.png",
//     },
//     quantity: 1,
//     selectedSize: "L",
//     selectedColor: "black",
//   },
// ];

const CartPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeStep = parseInt(searchParams.get("step") || "1");
  const [shippingForm, setShippingForm] = useState<ShippingFormInputs>();
  const { cart, removeFromCart } = useCartStore();
  if (cart.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-5 font-medium">
        Cart is Empty 👋
      </p>
    );
  }
  return (
    <div className="flex flex-col gap-8 items-center justify-center mt-12">
      {/* Title */}
      <h1 className="text-2xl font-medium">Your Shopping Cart</h1>
      {/* Steps */}
      <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
        {steps.map((step) => (
          <div
            key={step.id}
            className={`flex items-center gap-2 border-b-2  pb-4 ${step.id === activeStep ? "border-gray-800" : "border-gray-200"}`}
          >
            <div
              className={`flex w-6 h-6 rounded-full items-center justify-center text-white p-4 ${step.id === activeStep ? "bg-gray-800" : "bg-gray-400"}`}
            >
              {step.id}
            </div>
            <p
              className={`text-sm font-medium ${step.id === activeStep ? "text-gray-800" : "text-gray-400"}`}
            >
              {step.title}
            </p>
          </div>
        ))}
      </div>
      {/* Steps & Details */}
      <div className="w-full flex flex-col lg:flex-row gap-16">
        {/* steps */}
        <div className="w-full lg:w-7/12 h-max shadow-lg border border-gray-100 p-8 rounded-lg flex flex-col gap-8">
          {activeStep === 1 ? (
            cart.map((item) => (
              // single cart item
              <div
                key={item.id + item.selectedColor + item.selectedSize}
                className="flex items-center justify-between"
              >
                {/* image and details */}
                <div className="flex gap-8">
                  {/* Image */}
                  <div className="relative w-32 h-32 bg-gray-50 rounded-lg overflow-hidden">
                    <Image
                      src={item.images[item.selectedColor]}
                      alt={item.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  {/* Details */}
                  <div className="flex flex-col justify-between">
                    <div className="flex flex-col gap-1">
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-gray-500">
                        Quantity : {item.quantity}
                      </p>
                      <p className="text-xs text-gray-500">
                        Size : {item.selectedSize}
                      </p>
                      <p className="text-xs text-gray-500">
                        Color : {item.selectedColor}
                      </p>
                    </div>
                    <p className="font-medium">₹ {item.price.toFixed(2)}</p>
                  </div>
                </div>
                {/* delete button */}
                <button
                  onClick={() => removeFromCart(item)}
                  className="w-8 h-8 rounded-full bg-red-100 hover:bg-red-200 transition-all duration-300 text-red-400 flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          ) : activeStep === 2 ? (
            <ShippingForm setShippingForm={setShippingForm} />
          ) : activeStep === 3 && shippingForm ? (
            <PaymentForm />
          ) : (
            <p className="text-sm text-gray-500">
              Please fill in the shipping form to continue
            </p>
          )}
        </div>
        {/* details */}
        <div className="w-full h-max lg:w-5/12 shadow-lg border border-gray-100 p-8 rounded-lg flex flex-col gap-8">
          <h2 className="font-semibold">Cart Details</h2>
          <div className="flex flex-col gap-4">
            <div className="flex justify-between text-sm">
              <p className=" text-gray-500">SubTotal</p>
              <p className="font-medium">
                ₹{" "}
                {cart
                  .reduce((acc, item) => acc + item.price * item.quantity, 0)
                  .toFixed(2)}
              </p>
            </div>
            <div className="flex justify-between text-sm">
              <p className=" text-gray-500">Discount(10%)</p>
              <p className="font-medium">₹ {(100).toFixed(2)}</p>
            </div>
            <div className="flex justify-between text-sm">
              <p className=" text-gray-500">Shipping Fee</p>
              <p className="font-medium">₹ {(50).toFixed(2)}</p>
            </div>
            <hr className="border-gray-200" />
            <div className="flex justify-between">
              <p className=" text-gray-800 font-semibold">Total</p>
              <p className="font-medium">
                ₹{" "}
                {cart
                  .reduce((acc, item) => acc + item.price * item.quantity, 0)
                  .toFixed(2)}
              </p>
            </div>
          </div>
          {activeStep === 1 && (
            <button
              onClick={() => router.push("/cart?step=2", { scroll: false })}
              className="w-full hover:bg-gray-900 transition  bg-gray-800 text-white p-2 rounded-lg cursor-pointer flex gap-2 justify-center items-center"
            >
              Continue
              <ArrowRight className="w-4 h-4 mt-1" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartPage;
