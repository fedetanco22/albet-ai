const WHATSAPP_URL =
  "https://wa.me/TUNUMERO?text=Hola!%20Vi%20getalbet.ai%20y%20me%20interesa%20la%20capacitación%20AI";

export function CTA() {
  return (
    <section className="final-cta" id="contacto">
      <div className="container">
        <h2>
          Agendemos<br />
          <span>15 minutos.</span>
        </h2>
        <p>Sin compromiso. Sin letra chica. Solo una charla para ver cómo AI puede ayudarte.</p>
        <a href={WHATSAPP_URL} className="hero-cta" target="_blank" rel="noopener noreferrer">
          Escribime por WhatsApp
        </a>
        <p className="final-note">
          O enviame un email a{" "}
          <a href="mailto:hola@getalbet.ai">hola@getalbet.ai</a>
        </p>
      </div>
    </section>
  );
}
