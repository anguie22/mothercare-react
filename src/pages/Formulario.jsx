import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { alertaGeneral } from "../utils/alertas";
import { generarToken } from "../utils/Functions.js";
import { endpoints } from "../utils/Api";
import "./Formulario.css"; 

const Formulario = () => {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [confirmarContraseña, setConfirmarContraseña] = useState("");
  const navigate = useNavigate();

  const registrarUsuario = async (e) => {
    e.preventDefault();

    if (contraseña !== confirmarContraseña) {
      alertaGeneral("Error", "Las contraseñas no coinciden", "error");
      return;
    }

    const nuevoUsuario = { nombre, correo, contraseña };

    try {
      const res = await fetch(endpoints.usuarios, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoUsuario),
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem("usuario", JSON.stringify(data));
        localStorage.setItem("token", generarToken());

        alertaGeneral("Éxito", "Usuario registrado correctamente", "success");
        navigate("/home");
      } else {
        alertaGeneral("Error", "No se pudo registrar el usuario", "error");
      }
    } catch (err) {
      console.error("Error en el registro:", err);
      alertaGeneral("Error", "Error al conectar con el servidor", "error");
    }
  };

  return (
    <div>
    
      <div className="banner">
        <h1>Bienvenido a Mothercare</h1>
      </div>

     
      <div className="form-container">
        <h3>Crear una cuenta</h3>
        <form onSubmit={registrarUsuario}>
          <input
            type="text"
            placeholder="Nombre completo"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Correo electrónico"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={contraseña}
            onChange={(e) => setContraseña(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Confirmar contraseña"
            value={confirmarContraseña}
            onChange={(e) => setConfirmarContraseña(e.target.value)}
            required
          />
          <button type="submit">Registrarme</button>
        </form>

        <p className="signup-link">
          ¿Ya tienes cuenta? <a href="/">Inicia sesión</a>
        </p>
      </div>
    </div>
  );
};

export default Formulario;