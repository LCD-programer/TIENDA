import React, { useState } from "react";

function ProductManager({ products, setProducts }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  function addProduct(e) {
    e.preventDefault();
    setProducts([...products, {
      id: Date.now(),
      name,
      price: parseFloat(price),
      image
    }]);
    setName(""); setPrice(""); setImage("");
  }

  function deleteProduct(id) {
    setProducts(products.filter(p => p.id !== id));
  }

  function editPrice(id, newPrice) {
    setProducts(products.map(p => p.id === id ? { ...p, price: parseFloat(newPrice) } : p));
  }

  return (
    <div className="mb-8">
      <h2 className="font-bold text-lg mb-2">Gestionar Productos</h2>
      <form className="flex flex-col gap-2 mb-4" onSubmit={addProduct}>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          className="p-1 border rounded" placeholder="Nombre"
          required />
        <input
          value={price}
          onChange={e => setPrice(e.target.value)}
          type="number" step="0.01"
          className="p-1 border rounded" placeholder="Precio"
          required />
        <input
          value={image}
          onChange={e => setImage(e.target.value)}
          className="p-1 border rounded" placeholder="URL de imagen" />
        <button className="bg-green-500 text-white py-1 rounded">Agregar producto</button>
      </form>
      <ul>
        {products.map(p => (
          <li key={p.id} className="flex items-center mb-2">
            <img src={p.image} alt={p.name} className="h-8 w-8 object-cover rounded mr-2" />
            <span>{p.name}</span>
            <input
              type="number"
              className="ml-2 border p-1 w-20"
              value={p.price}
              onChange={e => editPrice(p.id, e.target.value)}
            />
            <button className="ml-2 bg-red-400 text-white px-2 rounded" onClick={() => deleteProduct(p.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductManager;