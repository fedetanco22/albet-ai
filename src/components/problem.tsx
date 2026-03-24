const PROBLEMS = [
  { bold: "Perdés horas", text: "en tareas que una máquina podría hacer en minutos." },
  { bold: "Probaste ChatGPT", text: "pero los resultados no fueron lo que esperabas." },
  { bold: "No tenés tiempo", text: "para hacer un curso de 40 módulos ni ganas de aprender solo." },
  { bold: "Necesitás que alguien se siente con vos", text: "y te lo deje funcionando." },
];

export function Problem() {
  return (
    <section className="problem">
      <div className="container">
        <div className="problem-label">El problema</div>
        <h2>
          Sabés que AI puede ayudarte.<br />
          Pero no sabés por dónde arrancar.
        </h2>
        <ul className="problem-list">
          {PROBLEMS.map((item) => (
            <li key={item.bold}>
              <strong>{item.bold}</strong> {item.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
