const ITEMS = [
  { icon: "⚡", title: "Scheduling", desc: "Posts automáticos" },
  { icon: "🌐", title: "Landing pages", desc: "Tu web profesional" },
  { icon: "💬", title: "Chatbots", desc: "Atención 24/7" },
  { icon: "🔗", title: "Integraciones", desc: "Conectar herramientas" },
  { icon: "📧", title: "Email automation", desc: "Respuestas automáticas" },
  { icon: "📊", title: "Pipelines AI", desc: "Flujos de datos" },
];

export function Automations() {
  return (
    <section className="automations">
      <div className="container">
        <div className="automations-label">Servicio adicional</div>
        <h2>Automatizaciones a medida</h2>
        <p className="automations-intro">
          Si además de aprender querés que te deje sistemas funcionando, puedo construirte:
        </p>
        <div className="auto-grid">
          {ITEMS.map((item) => (
            <div key={item.title} className="auto-item">
              <div className="auto-item-icon">{item.icon}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
