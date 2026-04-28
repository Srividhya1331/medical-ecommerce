"use client";
import { CartItem as CartItemType } from "@/types";
import { useCart } from "@/context/CartContext";

export default function CartItem({ item }: { item: CartItemType }) {
  const { removeFromCart } = useCart();
  return (
    <div className="flex justify-between items-center border-b py-4">
      <div>
        <h4 className="font-semibold text-gray-800">{item.product.name}</h4>
        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
      </div>
      <div className="flex items-center gap-4">
        <span className="font-bold text-blue-700">
          ₹{item.product.price * item.quantity}
        </span>
        <button
          onClick={() => removeFromCart(item.product.id)}
          className="text-red-500 text-sm hover:underline"
        >
          Remove
        </button>
      </div>
    </div>
  );
}