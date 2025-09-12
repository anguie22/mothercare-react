// src/layouts/Layout.jsx
import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Layout({ children }) {
  return (
    <div>
      {/* Encabezado */}
      <Header />

      {/* Contenido principal */}
      <main style={{ minHeight: "80vh", padding: "1rem" }}>
        {children}
      </main>

      {/* Pie de página */}
      <Footer />
    </div>
  );
}

export default Layout;