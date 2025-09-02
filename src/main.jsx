import React, { useEffect, useState } from "react";
import axios from "axios";
import React from 'react';
import ReactDOM from 'react-dom/client';
import main from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

function main() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error("API error:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
        🛍️ Fake Store with Tailwind
      </h1>

      {loading ? (
        <p className="text-center text-gray-600">Loading...</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
              <img
                src={product.image}
                alt={product.title}
                className="h-40 w-full object-contain mb-4"
              />
              <h2 className="text-md font-semibold mb-2 text-gray-900">
                {product.title}
              </h2>
              <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                {product.description}
              </p>
              <p className="font-bold text-blue-600">${product.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default main;
