import React, { useEffect, useState } from "react";
import Mainlayout from "./Layouts/Mainlayout";

function Deals() {
  const [products, setProducts] = useState([]);

  // Fetch products from dummyjson API
  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=23")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  return (
    <Mainlayout>
      <div>
        <h1 className="text-5xl font-bold text-center py-20">Deals</h1>

        <div className="px-8 grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-gray-300 rounded-lg shadow hover:shadow-lg transition duration-200"
            >
              {/* Product Image */}
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-48 object-contain bg-white rounded-t"
              />

              {/* Product Details */}
              <div className="px-4 py-3">
                <div className="font-medium text-sm mb-1 truncate">
                  {product.title}
                </div>
                <div className="text-red-600 font-bold text-xl mb-2">
                  ${product.price}
                </div>

                {/* Quantity Buttons */}
                <div className="flex items-center border border-gray-400 rounded w-full justify-between px-2 py-1 mb-3">
                  <button className="text-gray-500 text-2xl font-thin hover:text-gray-700">
                    −
                  </button>
                  <span className="text-lg">1</span>
                  <button className="text-black text-2xl hover:text-gray-700">
                    +
                  </button>
                </div>

                {/* Add to Cart */}
                <button className="bg-black text-white h-10 w-full rounded-full hover:bg-gray-900 transition">
                  Add to cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Mainlayout>
  );
}

export default Deals;
