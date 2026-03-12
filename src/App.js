import React, { useState } from "react";
import logoBocar from "./assets/BOCAR_LOGO.png";

function App() {
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [mensaje, setMensaje] = useState("");


  const estilos = {
    pagina: {
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#eef1f5",
      fontFamily: "Arial, sans-serif",
    },
    tarjeta: {
      width: "420px",
      backgroundColor: "#ffffff",
      borderRadius: "18px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
      padding: "40px 35px",
      textAlign: "center",
    },
    logo: {
      width: "150px",
      marginBottom: "8px",
      display: "block",
      marginLeft: "auto",
      marginRight: "auto",
    },
    tituloEmpresa: {
      color: "#0A3570",
      fontSize: "24px",
      fontWeight: "700",
      marginBottom: "30px",
      letterSpacing: "0.5px",
    },
    tituloLogin: {
      color: "#1f2937",
      fontSize: "26px",
      fontWeight: "700",
      marginBottom: "15px",
    },
    formulario: {
      display: "flex",
      flexDirection: "column",
      gap: "20px",
    },
    input: {
      width: "100%",
      padding: "16px",
      border: "1px solid #d7dde8",
      borderRadius: "12px",
      fontSize: "16px",
      outline: "none",
      color: "#4b5563",
      boxSizing: "border-box",
    },
    boton: {
      width: "100%",
      padding: "16px",
      backgroundColor: "#0A3570",
      color: "#ffffff",
      border: "none",
      borderRadius: "12px",
      fontSize: "18px",
      fontWeight: "700",
      cursor: "pointer",
    },
    mensaje: {
      fontSize: "14px",
      color: "#2e7d32",
      marginTop: "-8px",
      marginBottom: "-8px",
    },
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (usuario.trim() === "" || contrasena.trim() === "") {
      setMensaje("Por favor, completa todos los campos.");
      return;
    }

    setMensaje("Login enviado correctamente.");
    console.log("Usuario:", usuario);
    console.log("Contraseña:", contrasena);
  };

  return (
    <div style={estilos.pagina}>
      <div style={estilos.tarjeta}>
        <img 
          src={logoBocar}
          alt="BOCAR"
          style={estilos.logo}
        />
        <h2 style={estilos.tituloLogin}>INICIAR SESIÓN</h2>

        <form style={estilos.formulario} onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            style={estilos.input}
          />
          <input
            type="password"
            placeholder="contraseña"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            style={estilos.input}
          />

          {mensaje && <p style={estilos.mensaje}>{mensaje}</p>}

          <button type="submit" style={estilos.boton}>
            ENTRAR
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;