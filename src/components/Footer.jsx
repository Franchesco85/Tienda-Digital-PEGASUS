import { FaInstagram, FaFacebook, FaTwitter, FaTiktok } from "react-icons/fa"; // ✅ Importamos los iconos

function Footer() {  
    return (  
        <footer style={{  
            backgroundColor: "#808080", /* Gris oscuro */
            padding: "15px",  
            textAlign: "center",  
            marginTop: "30px",  
            color: "white", /* Texto en blanco para mayor contraste */
            fontSize: "16px", /* Tamaño de fuente más grande */
            fontWeight: "bold", /* Negrita para destacar el mensaje */
            letterSpacing: "1px", /* Espaciado para mejorar la legibilidad */
            display: "flex", /* Ajustar distribución */
            flexDirection: "column",
            alignItems: "center"
        }}>  

            {/* ✅ Texto de derechos reservados */}
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                <p>&copy; 2025 - PEGASUS AR. Todos los derechos reservados</p>

                {/* ✅ Íconos de redes sociales */}
                <div style={{ display: "flex", gap: "10px" }}>
                    <FaInstagram size={24} style={{ color: "#E4405F" }} />
                    <FaFacebook size={24} style={{ color: "#1877F2" }} />
                    <FaTwitter size={24} style={{ color: "#1DA1F2" }} />
                    <FaTiktok size={24} style={{ color: "#000000" }} />
                </div>
            </div>
        </footer>  
    );  
}  

export default Footer;