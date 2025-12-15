import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Cliente from "./pages/Cliente";
import Comerciante from "./pages/Comerciante";
import Login from "./pages/Login";
import NavBar from "./components/NavBar";

function App() {
  const [session, setSession] = useState(null);

  return (
    <Router>
      <NavBar session={session} />
      <div className="container mx-auto p-4">
        <Routes>
          <Route path="/cliente" element={<Cliente session={session} />} />
          <Route
            path="/comerciante"
            element={session?.isMerchant ? (
              <Comerciante user={session.user} whatsapp={session.whatsapp} />
            ) : (
              <Navigate to="/login" replace />
            )}
          />
          <Route path="/login" element={<Login onLogin={setSession} />} />
          <Route path="*" element={<Navigate to="/cliente" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;