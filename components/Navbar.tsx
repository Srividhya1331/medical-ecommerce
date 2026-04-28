"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();
  return (
    <nav className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <Link href="/" className="text-xl font-bold tracking-wide">
        MedShop 🏥
      </Link>
      <div className="flex gap-6 text-sm font-medium">
        <Link href="/" className="hover:underline">Home</Link>
        <Link href="/products" className="hover:underline">Products</Link>
        <Link href="/cart" className="hover:underline">
          Cart {totalItems > 0 && (
            <span className="bg-red-500 text-white rounded-full px-2 py-0.5 text-xs ml-1">
              {totalItems}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}