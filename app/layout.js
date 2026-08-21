import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-950 text-white">
        <CartProvider>
          <Navbar />

          <main className="flex-1">
            {children}
          </main>
        </CartProvider>
      </body>
    </html>
  );
}