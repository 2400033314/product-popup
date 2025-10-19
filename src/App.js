import React, { useState } from "react";

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: "Pens",
      price: "$5",
      shortDesc: "Smooth writing gel pens.",
      longDesc:
        "These pens offer a smooth, fast-drying gel ink perfect for students and professionals. Available in blue, black, and red colors. Comfortable grip for long writing sessions.",
      image: "https://via.placeholder.com/300x200?text=Pens",
    },
    {
      id: 2,
      name: "Books",
      price: "$15",
      shortDesc: "Pack of 5 ruled notebooks.",
      longDesc:
        "Premium quality notebooks with 200 pages each. Ideal for school, college, or office use. Strong binding and smooth paper for a better writing experience.",
      image: "https://via.placeholder.com/300x200?text=Books",
    },
    {
      id: 3,
      name: "Geometry Box",
      price: "$8",
      shortDesc: "Complete geometry tool set.",
      longDesc:
        "A durable geometry box including compass, divider, ruler, protractor, and set squares. Ideal for mathematics, engineering drawing, and school projects.",
      image: "https://via.placeholder.com/300x200?text=Geometry+Box",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-2xl font-bold mb-6 text-center">Stationery Products</h1>

      {/* Product List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => setSelectedProduct(product)}
            className="bg-white shadow-md p-4 rounded-xl hover:shadow-lg cursor-pointer transition"
          >
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <p className="text-gray-600">{product.price}</p>
            <p className="text-sm text-gray-500 mt-2">{product.shortDesc}</p>
          </div>
        ))}
      </div>

      {/* POP-UP MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
          <div className="bg-white p-6 rounded-2xl shadow-2xl w-96 relative">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-2 right-2 text-gray-500 hover:text-red-600 text-xl"
            >
              ✖
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="rounded-lg mb-4"
            />
            <h2 className="text-xl font-bold mb-2">{selectedProduct.name}</h2>
            <p className="text-gray-700 mb-2">{selectedProduct.price}</p>
            <p className="text-gray-600">{selectedProduct.longDesc}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
