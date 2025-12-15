import React, { useState } from "react";

function CheckoutForm({ onSubmit, onCancel }) {
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({ address, notes, firstname, lastname });
  }

  return (
    <form className="border p-4 rounded mt-8" onSubmit={handleSubmit}>
      <h2 className="font-bold mb-4">Datos de envío</h2>
      <label className="block mb-2">
        Nombre:
        <input required className="block border rounded w-full p-1"
          value={firstname} onChange={e => setFirstname(e.target.value)} />
      </label>
      <label className="block mb-2">
        Apellido:
        <input required className="block border rounded w-full p-1"
          value={lastname} onChange={e => setLastname(e.target.value)} />
      </label>
      <label className="block mb-2">
        Dirección de entrega:
        <input
          required
          className="block border rounded w-full p-1"
          value={address}
          onChange={e => setAddress(e.target.value)}
        />
      </label>
      <label className="block mb-2">
        Observaciones (ej: 5to piso, timbre, portero, etc):
        <textarea
          className="block border rounded w-full p-1"
          value={notes}
          onChange={e => setNotes(e.target.value)}
        />
      </label>
      <div className="flex gap-4 mt-4">
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Confirmar pedido</button>
        <button type="button" className="bg-gray-400 text-white px-4 py-2 rounded" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  );
}

export default CheckoutForm;