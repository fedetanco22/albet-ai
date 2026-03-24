import { LogoIcon } from "./logo";

export function Nav() {
  return (
    <nav>
      <div className="container">
        <a href="#" className="logo-mark">
          <LogoIcon />
          <span className="logo-text">
            <span className="accent">AL</span>
            <span className="white">BET</span>
          </span>
        </a>
        <a href="#contacto" className="nav-cta">Agendá tu llamada</a>
      </div>
    </nav>
  );
}
