"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useForm } from "react-hook-form";
import Script from "next/script";

const Page = () => {
    const { cart } = useCart();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const items = cart.reduce(
        (item, product) => item + product.quantity,
        0
    );

    const subtotal = cart.reduce(
        (total, product) =>
            total + product.quantity * product.price,
        0
    );

    const shipping = items > 0 ? 50 : 0;

    const grandTotal = Number(
        (subtotal + shipping).toFixed(2)
    );

    const handleForm = async (data) => {
        try {
            if (!window.Razorpay) {
                alert("Razorpay is not loaded yet.");
                return;
            }

            const orderData = {
                customer: data,
                items: cart,
                total: grandTotal,
            };

            console.log("Order Data:", orderData);

            const orderResponse = await fetch(
                "/api/payment/create-order",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        amount: grandTotal,
                    }),
                }
            );

            if (!orderResponse.ok) {
                throw new Error(
                    "Failed to create payment order"
                );
            }

            const order = await orderResponse.json();

            console.log("Razorpay Order:", order);

            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
                amount: order.amount,
                currency: order.currency,
                name: "My Store",
                description: "Product Purchase",
                order_id: order.id,

                handler: function (response) {
                    console.log(
                        "Payment Response:",
                        response
                    );

                    console.log(
                        "Payment ID:",
                        response.razorpay_payment_id
                    );

                    console.log(
                        "Order ID:",
                        response.razorpay_order_id
                    );

                    console.log(
                        "Signature:",
                        response.razorpay_signature
                    );
                },

                prefill: {
                    name: data.name,
                    contact: data.phone,
                },

                theme: {
                    color: "#2563eb",
                },
            };

            const razorpay = new window.Razorpay(
                options
            );

            razorpay.on(
                "payment.failed",
                function (response) {
                    console.log(
                        "Payment Failed:",
                        response.error
                    );
                }
            );

            razorpay.open();
        } catch (error) {
            console.error(
                "Payment Error:",
                error
            );
        }
    };

    return (
        <>
            <Script
                src="https://checkout.razorpay.com/v1/checkout.js"
                strategy="afterInteractive"
            />

            <div className="min-h-screen bg-gray-950 px-6 py-12 text-white">
                <div className="mx-auto max-w-7xl">

                    {/* Header */}
                    <div className="mb-10">
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                            Secure Checkout
                        </p>

                        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
                            Checkout
                        </h1>

                        <p className="mt-3 text-gray-400">
                            Complete your details and place your order.
                        </p>
                    </div>

                    {cart.length === 0 ? (
                        <div className="flex min-h-[400px] flex-col items-center justify-center rounded-3xl border border-gray-800 bg-gray-900 text-center">
                            <div className="text-6xl">🛒</div>

                            <h2 className="mt-5 text-2xl font-bold">
                                Your cart is empty
                            </h2>

                            <p className="mt-2 text-gray-400">
                                Add some products before checkout.
                            </p>
                        </div>
                    ) : (
                        <form
                            onSubmit={handleSubmit(handleForm)}
                            className="grid gap-8 lg:grid-cols-[1fr_400px]"
                        >
                            {/* Customer Details */}
                            <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 sm:p-8">
                                <h2 className="text-2xl font-bold">
                                    Customer Details
                                </h2>

                                <p className="mt-2 text-sm text-gray-400">
                                    Enter your information to continue.
                                </p>

                                {/* Name */}
                                <div className="mt-7">
                                    <label className="mb-2 block text-sm font-medium text-gray-300">
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Enter your name"
                                        {...register("name", {
                                            required: "Name is required!",
                                        })}
                                        className="w-full rounded-xl border border-gray-700 bg-gray-950 px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500"
                                    />

                                    {errors.name && (
                                        <p className="mt-2 text-sm text-red-400">
                                            {errors.name.message}
                                        </p>
                                    )}
                                </div>

                                {/* Phone */}
                                <div className="mt-5">
                                    <label className="mb-2 block text-sm font-medium text-gray-300">
                                        Phone Number
                                    </label>

                                    <input
                                        type="tel"
                                        placeholder="Enter your phone number"
                                        {...register("phone", {
                                            required:
                                                "Phone number is required!",
                                        })}
                                        className="w-full rounded-xl border border-gray-700 bg-gray-950 px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500"
                                    />

                                    {errors.phone && (
                                        <p className="mt-2 text-sm text-red-400">
                                            {errors.phone.message}
                                        </p>
                                    )}
                                </div>

                                {/* City */}
                                <div className="mt-5">
                                    <label className="mb-2 block text-sm font-medium text-gray-300">
                                        City
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Enter your city"
                                        {...register("city", {
                                            required: "City is required!",
                                        })}
                                        className="w-full rounded-xl border border-gray-700 bg-gray-950 px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500"
                                    />

                                    {errors.city && (
                                        <p className="mt-2 text-sm text-red-400">
                                            {errors.city.message}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Order Summary */}
                            <div className="h-fit rounded-2xl border border-gray-800 bg-gray-900 p-6 sm:p-7 lg:sticky lg:top-24">
                                <h2 className="text-2xl font-bold">
                                    Order Summary
                                </h2>

                                {/* Products */}
                                <div className="mt-6 space-y-4">
                                    {cart.map((product) => (
                                        <div
                                            key={product.id}
                                            className="flex gap-4"
                                        >
                                            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-gray-800">
                                                <Image
                                                    src={
                                                        product.thumbnail ||
                                                        product.url
                                                    }
                                                    alt={product.title}
                                                    fill
                                                    className="object-cover"
                                                    sizes="64px"
                                                />
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <p className="truncate font-medium">
                                                    {product.title}
                                                </p>

                                                <p className="mt-1 text-sm text-gray-400">
                                                    {product.quantity} × ₹
                                                    {product.price}
                                                </p>
                                            </div>

                                            <p className="font-semibold">
                                                ₹
                                                {(
                                                    product.quantity *
                                                    product.price
                                                ).toFixed(2)}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <div className="my-6 border-t border-gray-800" />

                                {/* Price Details */}
                                <div className="space-y-4">
                                    <div className="flex justify-between text-gray-400">
                                        <span>Items</span>
                                        <span>{items}</span>
                                    </div>

                                    <div className="flex justify-between text-gray-400">
                                        <span>Subtotal</span>
                                        <span>
                                            ₹{subtotal.toFixed(2)}
                                        </span>
                                    </div>

                                    <div className="flex justify-between text-gray-400">
                                        <span>Shipping</span>
                                        <span>
                                            ₹{shipping.toFixed(2)}
                                        </span>
                                    </div>
                                </div>

                                <div className="my-6 border-t border-gray-800" />

                                {/* Total */}
                                <div className="flex items-center justify-between">
                                    <span className="text-lg font-semibold">
                                        Total
                                    </span>

                                    <span className="text-2xl font-bold text-blue-400">
                                        ₹{grandTotal.toFixed(2)}
                                    </span>
                                </div>

                                {/* Payment Button */}
                                <button
                                    type="submit"
                                    className="mt-7 w-full rounded-xl bg-blue-600 px-5 py-4 font-semibold transition hover:bg-blue-700 active:scale-[0.99]"
                                >
                                    Pay ₹{grandTotal.toFixed(2)}
                                </button>

                                <p className="mt-4 text-center text-xs text-gray-500">
                                    Secure payment powered by Razorpay
                                </p>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </>
    );
};

export default Page;