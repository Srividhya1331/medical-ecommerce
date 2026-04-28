"use client";
import { useCart } from "@/context/CartContext";
import CartItem from "@/components/CartItem";

export default function CartPage() {
  const { cart, clearCart, totalPrice, totalItems } = useCart();

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 text-gray-500">
        <p className="text-2xl mb-4">🛒 Your cart is empty</p>
        <a href="/products" className="text-blue-600 hover:underline">
          Continue Shopping
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Your Cart ({totalItems} items)
      </h2>
      <div className="bg-white rounded-xl shadow p-6">
        {cart.map((item) => (
          <CartItem key={item.product.id} item={item} />
        ))}
        <div className="flex justify-between items-center mt-6 pt-4 border-t">
          <span className="text-xl font-bold">Total: ₹{totalPrice}</span>
          <div className="flex gap-3">
            <button
              onClick={clearCart}
              className="border border-red-500 text-red-500 px-4 py-2 rounded-lg hover:bg-red-50 transition"
            >
              Clear Cart
            </button>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}