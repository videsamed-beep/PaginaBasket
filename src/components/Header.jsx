import React from "react";

export default function Header({ darkMode, setDarkMode }) {
  return (
    <header className="header" role="banner">
      <div className="header__inner">
        <div className="brand">
          <div className="brand__logo">🏀</div>
          <div className="brand__title">Basket Performance</div>
        </div>

        <nav className="header__nav" aria-label="Main navigation">
          <ul className="header__nav-list">
            <li className="header__nav-item"><a className="header__nav-link" href="#">Inicio</a></li>
            <li className="header__nav-item"><a className="header__nav-link" href="#">Jugadores</a></li>
            <li className="header__nav-item"><a className="header__nav-link" href="#">Reportes</a></li>
          </ul>
        </nav>

        <div className="header__controls">
          <button
            className="btn btn--ghost header__theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {darkMode ? "☾" : "☀"}
          </button>
        </div>
      </div>

      <div className="hero" role="region" aria-label="Hero">
        {/* hero background image — coloca src/assets/hero-bg.jpg en tu proyecto */}
        <div className="hero__bg" aria-hidden="true" />
        <div className="hero__overlay">
          <h1 className="hero__title">Central de Rendimiento</h1>
          <p className="hero__subtitle">Monitorea intensidad, estadísticas y desempeño</p>
        </div>
      </div>
    </header>
  );
}
