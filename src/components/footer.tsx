import { LogoIcon } from "./logo";

export function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-logo">
          <LogoIcon />
          <span>ALBET</span>
        </div>
        <p>© 2026 ALBET — getalbet.ai</p>
      </div>
    </footer>
  );
}
