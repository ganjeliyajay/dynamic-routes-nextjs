"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

const CartPage = () => {
    const router = useRouter();

    const {
        cart,
        decrementQuality,
        incrementQuality,
        removeProduct,
    } = useCart();

    const items = cart.reduce(
        (item, product) => item + product.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (total, product) =>
            total + product.quantity * product.price,
        0
    );

    const shipping = items > 0 ? 50 : 0;

    const grandTotal = Number(
        (shipping + totalPrice).toFixed(2)
    );

    return (
        <div className="min-h-screen bg-gray-950 px-6 py-12 text-white">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-10">
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                        Shopping Cart
                    </p>

                    <h1 className="mt-3 text-4xl font-bold">
                        Your Cart
                    </h1>

                    <p className="mt-2 text-gray-400">
                        Review your products before checkout.
                    </p>
                </div>

                {cart.length === 0 ? (
                    /* Empty Cart */
                    <div className="flex min-h-[400px] flex-col items-center justify-center rounded-3xl border border-gray-800 bg-gray-900 px-6 text-center">
                        <div className="mb-5 text-6xl">🛒</div>

                        <h2 className="text-2xl font-bold">
                            Your cart is empty
                        </h2>

                        <p className="mt-2 text-gray-400">
                            Add some products to your cart to continue.
                        </p>

                        <button
                            onClick={() => router.push("/products")}
                            className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700"
                        >
                            Browse Products
                        </button>
                    </div>
                ) : (
                    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">

                        {/* Cart Products */}
                        <div className="space-y-5">
                            {cart.map((product) => (
                                <div
                                    key={product.id}
                                    className="overflow-hidden rounded-2xl border border-gray-800 bg-gray-900"
                                >
                                    <div className="flex flex-col gap-5 p-5 sm:flex-row">

                                        {/* Product Image */}
                                        <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-xl bg-gray-800 sm:w-40">
                                            <Image
                                                src={
                                                    product.thumbnail ||
                                                    product.url
                                                }
                                                alt={product.title}
                                                fill
                                                className="object-cover"
                                                sizes="160px"
                                            />
                                        </div>

                                        {/* Product Info */}
                                        <div className="flex flex-1 flex-col">

                                            <div className="flex items-start justify-between gap-4">
                                                <div>
                                                    <h2 className="text-xl font-bold">
                                                        {product.title}
                                                    </h2>

                                                    <p className="mt-2 text-lg font-semibold text-blue-400">
                                                        ₹{product.price}
                                                    </p>
                                                </div>

                                                <button
                                                    onClick={() =>
                                                        removeProduct(product.id)
                                                    }
                                                    className="text-sm font-medium text-red-400 transition hover:text-red-300"
                                                >
                                                    Remove
                                                </button>
                                            </div>

                                            {/* Quantity */}
                                            <div className="mt-auto flex items-center gap-4 pt-5">
                                                <span className="text-sm text-gray-400">
                                                    Quantity
                                                </span>

                                                <div className="flex items-center overflow-hidden rounded-lg border border-gray-700">
                                                    <button
                                                        onClick={() =>
                                                            decrementQuality(product.id)
                                                        }
                                                        className="px-4 py-2 text-lg transition hover:bg-gray-800"
                                                    >
                                                        −
                                                    </button>

                                                    <span className="min-w-12 border-x border-gray-700 px-4 py-2 text-center font-semibold">
                                                        {product.quantity}
                                                    </span>

                                                    <button
                                                        onClick={() =>
                                                            incrementQuality(product.id)
                                                        }
                                                        className="px-4 py-2 text-lg transition hover:bg-gray-800"
                                                    >
                                                        +
                                                    </button>
                                                </div>

                                                <span className="ml-auto font-bold">
                                                    ₹
                                                    {(
                                                        product.price *
                                                        product.quantity
                                                    ).toFixed(2)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Order Summary */}
                        <div className="h-fit rounded-2xl border border-gray-800 bg-gray-900 p-6 lg:sticky lg:top-24">
                            <h2 className="text-2xl font-bold">
                                Order Summary
                            </h2>

                            <div className="mt-6 space-y-4">
                                <div className="flex justify-between text-gray-400">
                                    <span>Items</span>
                                    <span>{items}</span>
                                </div>

                                <div className="flex justify-between text-gray-400">
                                    <span>Subtotal</span>
                                    <span>
                                        ₹{totalPrice.toFixed(2)}
                                    </span>
                                </div>

                                <div className="flex justify-between text-gray-400">
                                    <span>Shipping</span>
                                    <span>
                                        ₹{shipping.toFixed(2)}
                                    </span>
                                </div>

                                <div className="border-t border-gray-800 pt-4">
                                    <div className="flex justify-between text-lg font-bold">
                                        <span>Total</span>
                                        <span className="text-blue-400">
                                            ₹{grandTotal.toFixed(2)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => router.push("/checkout")}
                                className="mt-7 w-full rounded-xl bg-blue-600 px-5 py-3.5 font-semibold transition hover:bg-blue-700"
                            >
                                Proceed to Checkout
                            </button>

                            <button
                                onClick={() => router.push("/products")}
                                className="mt-3 w-full rounded-xl border border-gray-700 px-5 py-3.5 font-semibold text-gray-300 transition hover:bg-gray-800"
                            >
                                Continue Shopping
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartPage;