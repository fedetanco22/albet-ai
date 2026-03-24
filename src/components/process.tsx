const STEPS = [
  { num: "01", title: "Charlamos 15 min gratis", desc: "Entiendo qué hacés, qué necesitás, y cómo AI te puede ayudar. Sin compromiso." },
  { num: "02", title: "Sesión de Setup + Capacitación", desc: "2-3 horas donde te configuro todo, te enseño a usarlo, y practicamos juntos. Presencial o virtual." },
  { num: "03", title: "Entrega", desc: "Te dejo una guía personalizada con los prompts, herramientas configuradas, y los pasos para que no te pierdas." },
  { num: "04", title: "Soporte post-sesión", desc: "Te acompaño por WhatsApp los días siguientes para que arranques con confianza." },
];

export function Process() {
  return (
    <section className="process">
      <div className="container">
        <div className="process-label">Cómo funciona</div>
        <h2>Simple. Sin vueltas.</h2>
        <div className="process-steps">
          {STEPS.map((step) => (
            <div key={step.num} className="step">
              <div className="step-number">{step.num}</div>
              <div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
