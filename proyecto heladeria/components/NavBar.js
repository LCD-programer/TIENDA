import React from "react";
import { Link } from "react-router-dom";

function NavBar({ session }) {
  return (
    <nav className="bg-green-500 p-4 flex justify-between text-white">
      <div className="font-bold">AlimentosStore</div>
      <div className="flex gap-4">
        <Link to="/cliente" className="hover:underline">Cliente</Link>
        <Link to="/comerciante" className="hover:underline">Comerciante</Link>
        {!session && (
          <Link to="/login" className="hover:underline">Login</Link>
        )}
        {session && (
          <span>
            {session.isMerchant ? "Comerciante" : session.user}
          </span>
        )}
      </div>
    </nav>
  );
}

export default NavBar;