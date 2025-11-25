import React, { useState, useEffect } from "react";

const statData = [
  { title: "Jugadores en la Plaza", value: "20", isAccent: true },
  { title: "Promedio de Puntos", value: "16.6", isAccent: false },
  { title: "Promedio de Rebotes", value: "6.8", isAccent: false },
];

function StatCard({ title, value, isAccent }) {
  return (
    <div className={`stat-card ${isAccent ? "stat-card--accent" : ""}`}>
      <h4 className="stat-card__title">{title}</h4>
      <p className="stat-card__value">{value}</p>
    </div>
  );
}

export default function PerformanceCenter() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [searchHistory, setSearchHistory] = useState(() => {
    try {
      const saved = localStorage.getItem("searchHistory");
      return saved ? JSON.parse(saved) : ["Kevin Herre", "Jeff Hesk", "Sergio Delgado"];
    } catch {
      return ["Kevin Herre", "Jeff Hesk", "Sergio Delgado"];
    }
  });

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    if (debouncedSearch && debouncedSearch.length > 2) {
      setSearchHistory(prev => {
        const updated = [debouncedSearch, ...prev.filter(s => s !== debouncedSearch)];
        return updated.slice(0, 10);
      });
    }
  }, [debouncedSearch]);

  useEffect(() => {
    localStorage.setItem("searchHistory", JSON.stringify(searchHistory));
  }, [searchHistory]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    setDebouncedSearch(search.trim());
    setSearch("");
  };

  const handleClearHistory = () => setSearchHistory([]);

  return (
    <aside className="performance" aria-label="Central de Rendimiento">
      <div className="performance__stats">
        {statData.map((s, i) => <StatCard key={i} {...s} />)}
      </div>

      <form className="performance__search" onSubmit={handleSearch}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input performance__input"
          placeholder="Buscar jugador..."
          aria-label="Buscar jugador"
        />
        <button className="btn btn--primary" type="submit">Buscar</button>
      </form>

      <div className="performance__history">
        <div className="performance__history-header">
          <h5>Historial</h5>
          <button className="btn btn--ghost" onClick={handleClearHistory}>Limpiar</button>
        </div>
        <div className="tags">
          {searchHistory.length ? searchHistory.map((t, i) => (
            <span key={i} className="tag">{t}</span>
          )) : <p className="muted">Sin búsquedas recientes.</p>}
        </div>
      </div>
    </aside>
  );
}
