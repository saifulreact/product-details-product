import React from "react";

export default async function ProductsPage() {
  const res = await fetch("https://dummyjson.com/products");
  const data = await res.json();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-cyan-200 p-8">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-10">
        Products List 🛒
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data.products.map((product) => (
          <div
            key={product.id}
            className="bg-white p-5 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h2 className="text-lg font-semibold text-blue-800 mb-2">
              {product.title}
            </h2>
            <p className="text-gray-700 text-sm mb-2">
              {product.description.slice(0, 60)}...
            </p>
            <p className="font-bold text-blue-900">${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
