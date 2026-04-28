"use client";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import Image from "next/image";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  return (
    <div className="border rounded-xl shadow-sm hover:shadow-md transition p-4 flex flex-col gap-3 bg-white">
      <img
        src={product.image}
        alt={product.name}
        className="rounded-lg w-full h-40 object-cover"
      />
      <div className="flex justify-between items-start">
        <h3 className="font-semibold text-gray-800">{product.name}</h3>
        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
          {product.category}
        </span>
      </div>
      <p className="text-sm text-gray-500">{product.description}</p>
      <div className="flex justify-between items-center mt-auto">
        <span className="font-bold text-blue-700">₹{product.price}</span>
        {product.inStock ? (
          <button
            onClick={() => addToCart(product)}
            className="bg-blue-600 text-white text-sm px-4 py-1.5 rounded-lg hover:bg-blue-700 transition"
          >
            Add to Cart
          </button>
        ) : (
          <span className="text-red-500 text-sm">Out of Stock</span>
        )}
      </div>
    </div>
  );
}