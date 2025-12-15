import React from "react";

function ProductCatalog({ products, addToCart }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {products.map(product => (
        <div key={product.id} className="border rounded p-4 shadow flex flex-col">
          <img src={product.image} alt={product.name} className="h-32 object-cover mb-2" />
          <div className="font-bold">{product.name}</div>
          <div className="text-green-700 font-semibold mb-2">${product.price.toFixed(2)}</div>
          <button
            className="mt-auto bg-green-500 hover:bg-green-700 text-white py-1 px-3 rounded"
            onClick={() => addToCart(product)}
          >
            Añadir al carrito
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductCatalog;