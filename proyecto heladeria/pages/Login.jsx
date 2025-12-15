import React, { useState } from "react";

function Login({ onLogin }) {
  const [user, setUser] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [isMerchant, setIsMerchant] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (isMerchant && !whatsapp) {
      alert("Ingrese un número de WhatsApp para el comerciante.");
      return;
    }
    onLogin({
      user,
      isMerchant,
      whatsapp,
    });
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Iniciar sesión</h1>
      <form className="border p-4 rounded" onSubmit={handleSubmit}>
        <label className="block mb-2">
          Nombre de usuario:
          <input
            required
            className="block border rounded w-full p-1"
            value={user}
            onChange={e => setUser(e.target.value)}
          />
        </label>
        <label className="block mb-2">
          <input
            type="checkbox"
            checked={isMerchant}
            onChange={e => setIsMerchant(e.target.checked)}
          /> Soy comerciante
        </label>
        {isMerchant && (
          <label className="block mb-2">
            Número de WhatsApp (sin +, solo números):
            <input
              required
              className="block border rounded w-full p-1"
              value={whatsapp}
              onChange={e => setWhatsapp(e.target.value)}
              pattern="[0-9]{10,15}"
              placeholder="Ejemplo: 5491123456789"
            />
          </label>
        )}
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded mt-2">Iniciar sesión</button>
      </form>
    </div>
  );
}

export default Login;