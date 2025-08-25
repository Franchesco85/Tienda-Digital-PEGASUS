import { useState } from "react";
import { FaInstagram, FaFacebook, FaTwitter, FaTiktok, FaWhatsapp } from "react-icons/fa"; // ✅ Importamos los iconos
import logoPegasus from "../assets/Pegasus.jpg"; // ✅ Importamos el logo

function Contacto() {
  const [mensaje, setMensaje] = useState("");
  const [mostrarChat, setMostrarChat] = useState(false); // ✅ Estado para mostrar el chat

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "auto", position: "relative", backgroundColor: "#FFF8DC", borderRadius: "10px" }}> {/* ✅ Fondo amarillo clarito */}
      {/* ✅ Formulario de contacto */}
      <h2 style={{ textAlign: "center", fontSize: "24px", fontWeight: "bold" }}>
        Cualquier consulta, deja tu mensaje
      </h2>
      <form style={{ display: "flex", flexDirection: "column", gap: "15px", marginTop: "20px" }}>
        <textarea
          placeholder="Escribe tu consulta aquí..."
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          style={{ padding: "10px", fontSize: "16px", height: "120px", borderRadius: "5px", border: "1px solid #ccc" }}
        ></textarea>
        <button type="submit" style={{
          backgroundColor: "#007BFF",
          color: "white",
          padding: "10px",
          fontSize: "18px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}>
          Enviar
        </button>
      </form>

      {/* ✅ Footer con logo y secciones */}
      <footer style={{
        backgroundColor: "#f1f1f1",
        padding: "20px",
        marginTop: "30px",
        textAlign: "center",
        borderRadius: "10px"
      }}>
        {/* ✅ Nombre de la tienda más grande que el logo */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
          <h2 style={{ fontSize: "32px", fontWeight: "bold" }}>PEGASUS</h2>
          <img src={logoPegasus} alt="Logo Pegasus" style={{ width: "200px", height: "100px" }} />
        </div>

        <h3 style={{ fontSize: "20px", fontWeight: "bold", marginTop: "15px" }}>Ayuda</h3>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "20px", marginBottom: "15px" }}>
          <p>📍 Contactanos</p>
          <button style={{
            backgroundColor: "red",
            color: "white",
            padding: "8px",
            fontSize: "16px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}>
            🏳️‍⚧️ Botón de arrepentimiento
          </button>
        </div>
        <ul style={{ listStyleType: "none", padding: 0, fontSize: "16px", textAlign: "center" }}>
          <li>📜 Términos y condiciones</li>
          <li>🛠 Garantía de productos</li>
          <li>💼 Ventas corporativas</li>
        </ul>

        {/* ✅ Redes sociales */}
        <h3 style={{ fontSize: "18px", marginTop: "20px", fontWeight: "bold" }}>📲 Síguenos en nuestras redes sociales</h3>
        <div style={{ display: "flex", justifyContent: "center", gap: "15px", marginTop: "10px" }}>
          <FaInstagram size={30} style={{ color: "#E4405F" }} />
          <FaFacebook size={30} style={{ color: "#1877F2" }} />
          <FaTwitter size={30} style={{ color: "#1DA1F2" }} />
          <FaTiktok size={30} style={{ color: "#000000" }} />
        </div>
      </footer>

      {/* ✅ Botón de WhatsApp en la esquina inferior derecha */}
      <div style={{ position: "fixed", bottom: "20px", right: "20px", textAlign: "right" }}>
        <button 
          onClick={() => setMostrarChat(!mostrarChat)} 
          style={{
            backgroundColor: "#25D366", 
            color: "white",
            padding: "12px",
            fontSize: "18px",
            borderRadius: "50px",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }}
        >
          <FaWhatsapp size={30} style={{ color: "white" }} />
          <span>Chatea con nosotros</span>
        </button>

        {/* ✅ Chat desplegable */}
        {mostrarChat && (
          <div style={{
            backgroundColor: "#f1f1f1",
            padding: "15px",
            borderRadius: "10px",
            marginTop: "10px",
            textAlign: "left"
          }}>
            <p>📲 ¿Necesitas ayuda? Contáctanos por WhatsApp.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Contacto;