const PACKAGES = [
  {
    name: "Arranque", amount: "$150", currency: "USD",
    desc: "Sesión de 2 horas. Configuración + capacitación básica.",
    features: ["Configuración de AI para tu caso", "Capacitación práctica", "Guía personalizada", "7 días de soporte WhatsApp"],
    featured: false,
  },
  {
    name: "Completo", amount: "$300", currency: "USD",
    desc: "Sesión de 3 horas. Configuración avanzada + 1 automatización incluida.",
    features: ["Todo lo del Arranque", "Capacitación avanzada", "1 automatización incluida", "14 días de soporte"],
    featured: true,
  },
  {
    name: "Premium", amount: "$500", currency: "USD",
    desc: "Todo lo del Completo + estrategia personalizada + seguimiento.",
    features: ["Todo lo del Completo", "Automatizaciones adicionales", "Sesión de seguimiento a los 30 días", "30 días de soporte"],
    featured: false,
  },
  {
    name: "Automatizaciones", amount: "A cotizar", currency: "",
    desc: "Desarrollo custom para necesidades específicas.",
    features: ["Landing pages", "Chatbots e integraciones", "Pipelines de datos con AI", "Presupuesto según complejidad"],
    featured: false,
  },
];

export function Pricing() {
  return (
    <section className="pricing">
      <div className="container">
        <h2>Paquetes</h2>
        <div className="pricing-grid">
          {PACKAGES.map((pkg) => (
            <div key={pkg.name} className={`price-card${pkg.featured ? " featured" : ""}`}>
              <div className="price-name">{pkg.name}</div>
              <div className="price-amount">
                {pkg.amount} {pkg.currency && <span>{pkg.currency}</span>}
              </div>
              <p className="price-desc">{pkg.desc}</p>
              <ul className="price-features">
                {pkg.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
