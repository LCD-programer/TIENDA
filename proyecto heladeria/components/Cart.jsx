import React from "react";

function Cart({ cart, updateQuantity, removeFromCart, onCheckout }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return (
    <div className="mt-8 border p-4 rounded">
      <h2 className="font-bold text-xl mb-4">Carrito de compras</h2>
      {cart.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <div>
          <ul>
            {cart.map(item => (
              <li key={item.id} className="flex justify-between mb-2 items-center">
                <div>{item.name} x {item.quantity}</div>
                <div>
                  <button className="px-1" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <button className="px-1" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  <button className="ml-2 text-red-600" onClick={() => removeFromCart(item.id)}>
                    Quitar
                  </button>
                  <span className="ml-4">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-2 font-semibold">Total: ${total.toFixed(2)}</div>
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded mt-4"
            onClick={onCheckout}
          >
            Finalizar compra
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;