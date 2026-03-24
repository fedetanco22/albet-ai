const TAGS = [
  "React / Next.js", ".NET / C#", "Azure / AWS", "Claude AI",
  "MCP Servers", "Agentes AI", "Automatizaciones",
];

export function About() {
  return (
    <section className="about">
      <div className="container">
        <h2>
          No soy un consultor teórico.<br />
          Soy programador.
        </h2>
        <p className="about-text">
          Más de una década construyendo software, liderando equipos de ingeniería, y trabajando con AI en producción todos los días. Lo que te enseño es lo que uso. Lo que te configuro es lo que funciona.
        </p>
        <div className="about-tags">
          {TAGS.map((tag) => (
            <span key={tag} className="about-tag">{tag}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
