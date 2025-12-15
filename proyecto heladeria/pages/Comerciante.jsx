import React, { useState } from "react";
import ProductManager from "../components/ProductManager";
import PromotionManager from "../components/PromotionManager";
import OrdersPanel from "../components/OrdersPanel";

// Demostración en MOCK, deberías traer estos datos (productos, órdenes...) de un backend para la versión real.
function Comerciante({ user, whatsapp }) {
  const [products, setProducts] = useState([]);
  const [promotions, setPromotions] = useState([]);
  const [orders, setOrders] = useState([
    // Ejemplo de orden recibida (puedes quitarlo si deseas):
    // {
    //   firstname: "Juan",
    //   lastname: "Pérez",
    //   address: "Calle 123, Piso 5, Depto. B",
    //   notes: "Tocar timbre 'B'",
    //   items: [{ id: 1, name: "Manzanas", price: 2.5, quantity: 2 }],
    //   total: 5.00
    // }
  ]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Panel del Comerciante</h1>
      <ProductManager products={products} setProducts={setProducts} />
      <PromotionManager promotions={promotions} setPromotions={setPromotions} products={products} />
      <OrdersPanel orders={orders} whatsapp={whatsapp} />
    </div>
  );
}

export default Comerciante;