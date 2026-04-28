import Link from "next/link";

export default function Home() {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">
        Welcome to MedShop 🏥
      </h1>
      <p className="text-gray-600 text-lg mb-8 max-w-xl mx-auto">
        Your trusted online store for medical devices, diagnostic equipment,
        and healthcare products across India.
      </p>
      <Link
        href="/products"
        className="bg-blue-600 text-white px-8 py-3 rounded-xl text-lg hover:bg-blue-700 transition"
      >
        Shop Now
      </Link>
    </div>
  );
}