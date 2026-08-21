"use client";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

const Navbar = () => {
  const { cart } = useCart();
  const items = cart.reduce((item, product) => item + product.quantity, 0);

  return (
    <nav className="border-b border-gray-800 bg-gray-950 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold">
          MyStore
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/" className="text-gray-300 transition hover:text-white">
            Home
          </Link>

          <Link
            href="/products"
            className="text-gray-300 transition hover:text-white"
          >
            Products
          </Link>

          <Link
            href="/cart"
            className="text-gray-300 transition hover:text-white"
          >
            Cart({items})
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
