import React, { useState } from "react";

function PromotionManager({ promotions, setPromotions, products }) {
  const [text, setText] = useState("");
  const [productId, setProductId] = useState("");
  const [sent, setSent] = useState(false);

  function addPromotion(e) {
    e.preventDefault();
    setPromotions([...promotions, {
      id: Date.now(), text, productId
    }]);
    setSent(true);
    setTimeout(() => setSent(false), 2000);
    setText(""); setProductId("");
    alert("¡Promoción notificada a los clientes (simulado)!");
  }

  return (
    <div className="mb-8">
      <h2 className="font-bold text-lg mb-2">Promociones</h2>
      <form className="flex flex-col gap-2" onSubmit={addPromotion}>
        <select
          className="border p-1 rounded"
          value={productId}
          onChange={e => setProductId(e.target.value)} required
        >
          <option value="">Selecciona un producto</option>
          {products.map(p =>
            <option key={p.id} value={p.id}>{p.name}</option>
          )}
        </select>
        <input
          className="border p-1 rounded"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Texto de la promoción"
          required />
        <button className="bg-blue-500 text-white py-1 rounded">Crear promoción</button>
      </form>
      {sent && <div className="text-green-700">¡Promoción enviada!</div>}
      <ul>
        {promotions.map(p =>
          <li key={p.id}>{products.find(pr => pr.id === p.productId)?.name}: {p.text}</li>
        )}
      </ul>
    </div>
  );
}

export default PromotionManager;