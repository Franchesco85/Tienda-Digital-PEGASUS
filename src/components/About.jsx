function About() {
  return (
    <section style={{
      padding: "30px",
      maxWidth: "800px",
      margin: "auto",
      backgroundColor: "#007BFF", /* Fondo azul */
      color: "white", /* Letras blancas para contraste */
      borderRadius: "10px", /* Bordes redondeados */
      boxShadow: "0px 4px 10px rgba(0,0,0,0.2)" /* Sombra ligera */
    }}>
      <h2 style={{ textAlign: "center", fontSize: "26px", fontWeight: "bold" }}>Sobre Nosotros</h2>

      <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
        Desde su nacimiento en el año 2020, en plena pandemia, <strong>Pegasus</strong> ha revolucionado el mercado tecnológico en Argentina, 
        ofreciendo productos de alta calidad, tanto nacionales como importados, al mejor precio. En tiempos difíciles, supimos adaptarnos 
        y crecer, convirtiéndonos en una de las tiendas digitales más confiables del país.
      </p>

      <h3 style={{ fontSize: "22px", fontWeight: "bold", marginTop: "20px" }}>🌎 Variedad y Calidad Garantizada</h3>
      <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
        En <strong>Pegasus</strong>, entendemos que la tecnología avanza a pasos agigantados, por eso te ofrecemos una selección exclusiva 
        de auriculares, teclados, notebooks, smartphones, accesorios gamer y mucho más. Trabajamos con las mejores marcas, asegurando que 
        cada compra sea una inversión en innovación y rendimiento.
      </p>

      <h3 style={{ fontSize: "22px", fontWeight: "bold", marginTop: "20px" }}>🏪 Dos Sucursales para Tu Comodidad</h3>
      <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
        Si prefieres la experiencia de compra presencial, contamos con <strong>dos locales estratégicamente ubicados</strong> para brindarte atención personalizada:
      </p>
      <ul style={{ fontSize: "18px", lineHeight: "1.6" }}>
        <li>📍 <strong>Ciudad Autónoma de Buenos Aires</strong> – En pleno corazón de Palermo, sobre <strong>Avenida Santa Fe, cerca de la Rural</strong>.</li>
        <li>📍 <strong>Morón</strong> – En el barrio de Machado, calle <strong>Machado 2489</strong>, con asesoramiento especializado para clientes de zona oeste.</li>
      </ul>

      <h3 style={{ fontSize: "22px", fontWeight: "bold", marginTop: "20px" }}>💰 Las Mejores Ofertas de Argentina</h3>
      <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
        Nos caracterizamos por ofrecer <strong>precios competitivos y promociones únicas</strong>, asegurando que nuestros clientes siempre 
        obtengan lo mejor en tecnología sin pagar de más. Contamos con descuentos exclusivos y planes de financiación para que la última 
        innovación esté al alcance de todos.
      </p>

      <h3 style={{ fontSize: "22px", fontWeight: "bold", marginTop: "20px" }}>🚀 Compra Online de Forma Segura</h3>
      <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
        Nuestra plataforma digital está diseñada para una compra <strong>sencilla, rápida y segura</strong>. Con envíos a todo el país, 
        <strong>Pegasus</strong> se encarga de que recibas tu producto en la puerta de tu casa, sin complicaciones. Además, ofrecemos garantía 
        y servicio postventa para brindarte tranquilidad y respaldo en cada compra.
      </p>

      <h3 style={{ fontSize: "22px", fontWeight: "bold", marginTop: "20px", textAlign: "center" }}>📲 Visítanos y da el salto a la tecnología con <strong>Pegasus</strong>. ¡Tu tienda de confianza está aquí para ofrecerte lo mejor! 🔵✨</h3>
    </section>
  );
}

export default About;