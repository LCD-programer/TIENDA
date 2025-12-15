import React from "react";

function OrderConfirmation({ order, onFinish }) {
  return (
    <div className="bg-green-50 border-green-400 border p-4 rounded mt-8">
      <h1 className="font-bold text-2xl mb-2">¡Pedido realizado!</h1>
      <p className="mb-2">El comerciante recibirá los siguientes datos:</p>
      <div><b>Cliente:</b> {order.firstname} {order.lastname}</div>
      <div><b>Dirección:</b> {order.address}</div>
      <div><b>Observaciones:</b> {order.notes}</div>
      <div className="mt-2"><b>Productos:</b></div>
      <ul>
        {order.items.map(item => (
          <li key={item.id}>{item.name} x {item.quantity} (${(item.price * item.quantity).toFixed(2)})</li>
        ))}
      </ul>
      <div className="mt-2 font-semibold">Total: ${order.total.toFixed(2)}</div>
      <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded" onClick={onFinish}>Volver al catálogo</button>
    </div>
  );
}

export default OrderConfirmation;