import React, { useState } from "react";
import ProductCatalog from "../components/ProductCatalog";
import Cart from "../components/Cart";
import CheckoutForm from "../components/CheckoutForm";
import OrderConfirmation from "../components/OrderConfirmation";

// DEMO: productos simulados
const PRODUCTS = [
  { id: 1, name: "Manzanas", price: 2.5, image: "https://picsum.photos/200?fruit=1" },
  { id: 2, name: "Bananas", price: 1.2, image: "https://picsum.photos/200?fruit=2" },
  { id: 3, name: "Leche", price: 1.9, image: "https://picsum.photos/200?fruit=3" },
];

function Cliente({ session }) {
  const [cart, setCart] = useState([]);
  const [checkout, setCheckout] = useState(false);
  const [order, setOrder] = useState(null);

  function addToCart(product) {
    const exists = cart.find(item => item.id === product.id);
    if (exists) {
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  function updateQuantity(id, qty) {
    if (qty < 1) return;
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: qty } : item
    ));
  }

  function removeFromCart(id) {
    setCart(cart.filter(item => item.id !== id));
  }

  function handleCheckout() {
    setCheckout(true);
  }

  function handleOrder({ address, notes, firstname, lastname }) {
    const total = cart.reduce((s, item) => s + item.price * item.quantity, 0);
    setOrder({
      firstname,
      lastname,
      address,
      notes,
      items: cart,
      total,
    });
    setCart([]);
    setCheckout(false);
    // Aquí deberías notificar al estado global/servidor la nueva orden
  }

  function finish() {
    setOrder(null);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Catálogo de productos</h1>
      {!checkout && !order && (
        <>
          <ProductCatalog products={PRODUCTS} addToCart={addToCart} />
          <Cart cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} onCheckout={handleCheckout} />
        </>
      )}
      {checkout && !order && (
        <CheckoutForm onSubmit={handleOrder} onCancel={() => setCheckout(false)} />
      )}
      {order && (
        <OrderConfirmation order={order} onFinish={finish} />
      )}
    </div>
  );
}

export default Cliente;