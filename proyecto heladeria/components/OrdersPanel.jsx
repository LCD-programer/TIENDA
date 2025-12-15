import React from "react";

function OrdersPanel({ orders, whatsapp }) {
  function generarTicket(order) {
    const msg =
      `Pedido para: ${order.firstname} ${order.lastname}\n` +
      `Dirección: ${order.address}\n` +
      `Obs: ${order.notes || '-'}\n\n` +
      order.items.map(i => `• ${i.name} x${i.quantity} ($${(i.price * i.quantity).toFixed(2)})`).join('\n') +
      `\nTotal: $${order.total.toFixed(2)}`;
    return encodeURIComponent(msg);
  }

  return (
    <div>
      <h2 className="font-bold text-lg mb-2">Órdenes recibidas</h2>
      {orders.length === 0 && <p>No hay órdenes aún.</p>}
      {orders.map((order, idx) => (
        <div key={idx} className="border p-3 mb-3 rounded">
          <div><b>Cliente:</b> {order.firstname} {order.lastname}</div>
          <div><b>Dirección:</b> {order.address}</div>
          <div><b>Obs:</b> {order.notes}</div>
          <div><b>Productos:</b>
            <ul className="ml-4">
              {order.items.map((i, ix) => <li key={ix}>{i.name} x{i.quantity} (${(i.price * i.quantity).toFixed(2)})</li>)}
            </ul>
          </div>
          <div><b>Total:</b> ${order.total.toFixed(2)}</div>
          <a
            className="inline-block mt-2 bg-green-600 text-white px-3 py-1 rounded"
            href={`https://wa.me/${whatsapp}?text=${generarTicket(order)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Enviar a WhatsApp
          </a>
        </div>
      ))}
    </div>
  );
}

export default OrdersPanel;