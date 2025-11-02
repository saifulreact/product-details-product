import React from "react";
import Link from "next/link";

export default async function ProductDetailPage({ params }) {
  const { id } = params; // dynamic product id from URL
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  const product = await res.json();

  return (
    <div className="min-h-screen  from-blue-100 to-cyan-200 p-8 flex justify-center items-start">
      <div className="max-w-3xl bg-white p-6 rounded-2xl shadow-xl flex flex-col md:flex-row gap-6">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full md:w-1/2 h-64 md:h-auto object-cover rounded-xl"
        />
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-blue-900 mb-4">{product.title}</h1>
          <p className="text-gray-700 mb-4">{product.description}</p>
          <p className="text-xl font-semibold text-blue-800 mb-4">Price: ${product.price}</p>
          <p className="text-gray-600">Brand: {product.brand}</p>
          <p className="text-gray-600 mb-4">Category: {product.category}</p>

          <Link
            href="/products"
            className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            ← Back to Products
          </Link>
        </div>
      </div>
    </div>
  );
}
