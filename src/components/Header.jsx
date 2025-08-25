import logoPegasus from "../assets/Pegasus.jpg"; // ✅ Importamos la imagen del logo
import { FaWhatsapp } from "react-icons/fa"; // ✅ Importamos el icono de WhatsApp

function Header() {  
    return (  
        <header style={{  
            backgroundColor: "#007BFF", /* Azul */
            padding: "15px",  
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center", /* ✅ Centra el contenido */
            position: "relative"
        }}>  
            {/* ✅ Contenedor centrado con texto y logo */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <img  
                    src={logoPegasus}  
                    alt="Logo Pegasus"  
                    style={{ width: "200px", height: "100px" }}  
                />

                <h1 style={{ fontSize: "24px", fontWeight: "bold", letterSpacing: "1px" }}>
                    BIENVENIDOS A MI TIENDA DIGITAL PEGASUS
                </h1>  
            </div>

            {/* ✅ Icono de WhatsApp en la esquina superior derecha */}
            <a 
                href="https://wa.me/549XXXXXXXXXX" /* ✅ Reemplaza con tu número de WhatsApp */
                target="_blank" 
                rel="noopener noreferrer"
                style={{ position: "absolute", top: "15px", right: "20px", cursor: "pointer" }}
            >
                <FaWhatsapp size={40} style={{ color: "#25D366" }} /> {/* ✅ Tamaño mediano y color claro */}
            </a>
        </header>  
    );  
}  

export default Header;