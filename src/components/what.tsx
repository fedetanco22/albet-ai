const CARDS = [
  { icon: "_01", title: "Usar AI como asistente", desc: "Generar textos, analizar información, pensar ideas, resolver problemas. Para lo que necesites." },
  { icon: "_02", title: "Escribir prompts efectivos", desc: "La diferencia entre un resultado mediocre y uno excelente está en cómo le pedís las cosas." },
  { icon: "_03", title: "Adaptar AI a tu caso", desc: "No es lo mismo un contador que un chef. Te configuro los flujos para tu rubro específico." },
  { icon: "_04", title: "Ser independiente", desc: "Mi métrica de éxito es que después de la sesión puedas resolver problemas nuevos por tu cuenta." },
];

export function What() {
  return (
    <section className="what">
      <div className="container">
        <h2>Qué vas a aprender</h2>
        <p className="what-intro">
          Después de la sesión vas a poder hacer todo esto solo. Sin depender de nadie.
        </p>
        <div className="what-grid">
          {CARDS.map((card) => (
            <div key={card.icon} className="what-card">
              <div className="what-card-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
