import Footer from "../components/Footer";
import Header from "../components/Header";
import foto from "../assets/foto.jpeg";

import play5 from "../assets/play5.png";
import notebook from "../assets/Notebook1.png";
import auriculares from "../assets/Auriculares.png";
import smarttv from "../assets/SmartTv.png";

function Home() {
  const productos = [];

  return (
    <div style={{ backgroundColor: "#FFF8DC" }}> {/* ✅ Fondo amarillo clarito */}
      <Header />
      <main className="products container" id="lista-1">
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "2rem" }}>
          <img src={foto} alt="Logo principal" style={{ width: "200px", height: "200px" }} />
        </div>

        {/* Título de Productos Destacados */}
        <h2 style={{ textAlign: "center", fontSize: "2rem", fontWeight: "bold", marginBottom: "1.5rem" }}>
          ⭐ Productos Destacados ⭐
        </h2>

        {/* Galería de productos */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "2rem",
            justifyContent: "center",
            alignItems: "center",
            padding: "1rem",
            marginBottom: "2rem",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <img src={play5} alt="PlayStation 5" style={{ width: "100%", maxWidth: "200px", borderRadius: "10px" }} />
            <p>PlayStation 5</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <img src={notebook} alt="Notebook Profesional" style={{ width: "100%", maxWidth: "200px", borderRadius: "10px" }} />
            <p>Notebook Profesional</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <img src={auriculares} alt="Auriculares Vincha Premium" style={{ width: "100%", maxWidth: "200px", borderRadius: "10px" }} />
            <p>Auriculares Vincha Premium</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <img src={smarttv} alt="Smart TV 4K" style={{ width: "100%", maxWidth: "200px", borderRadius: "10px" }} />
            <p>Smart TV 4K</p>
          </div>
        </div>

        {/* ✅ Sección centrada con información de PEGASUS */}
        <div
          style={{
            textAlign: "center",
            backgroundColor: "#FDEBD0", /* Fondo suave */
            padding: "2rem",
            borderRadius: "10px",
            maxWidth: "800px",
            margin: "0 auto 2rem", /* Centramos el bloque */
            fontSize: "1.1rem",
            lineHeight: "1.6",
          }}
        >
          <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>
            🛍️ Bienvenidos a PEGASUS: Tu Tienda Digital de Tecnología
          </h2>
          <p>
            En <strong>PEGASUS</strong>, nos apasiona la tecnología y trabajamos cada día para
            ofrecerte lo mejor del mundo digital, al alcance de un clic. Somos una{" "}
            <strong>tienda online líder en Argentina</strong>, especializada en la venta de productos
            tecnológicos de última generación, y nos enorgullece brindar una experiencia de compra
            segura, rápida y confiable.
          </p>
          <p>
            Contamos con un <strong>catálogo amplio y diverso de productos importados</strong>,
            cuidadosamente seleccionados para que encuentres desde los gadgets más modernos hasta los
            dispositivos esenciales para el hogar o la oficina.
          </p>
          <p>
            En <strong>PEGASUS</strong>, <em>las ofertas no se detienen nunca</em>. Actualizamos
            nuestros precios constantemente para asegurarte los descuentos más competitivos del país.
          </p>
          <p>
            Gracias a la confianza de nuestros clientes, nos hemos posicionado como una de las tiendas
            tecnológicas más recomendadas de Argentina. Nuestro compromiso con la excelencia, el
            servicio postventa y la atención personalizada nos distingue en el rubro.
          </p>
          <p>
            Ya seas un entusiasta de la electrónica, un gamer, un estudiante, un profesional o
            simplemente alguien que quiere estar conectado con lo último en innovación digital,{" "}
            <strong>PEGASUS es tu lugar</strong>.
          </p>
        </div>

        <div className="products-content">
          {productos.map((producto) => (
            <div key={producto.id} className="product">
              <img src={producto.imagen} alt={producto.nombre} />
              <h3>{producto.nombre}</h3>
              <p>{producto.descripcion}</p>
              <p className="precio">{producto.precio}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Home;