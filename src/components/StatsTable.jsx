import React, { useState, useMemo } from "react";

const initialPlayers = [
  { name: "Kevin Herre", pts: 24, reb: 6, ast: 5, ef: 28, age: 28, id: "k1" },
  { name: "Jeff Hesk", pts: 18, reb: 8, ast: 3, ef: 22, age: 27, id: "j1" },
  { name: "Sergio Delgado", pts: 12, reb: 5, ast: 1, ef: 15, age: 24, id: "s1" },
  { name: "Ariana Gomez", pts: 10, reb: 4, ast: 2, ef: 12, age: 22, id: "a1" },
  { name: "Maria Lopez", pts: 16, reb: 7, ast: 4, ef: 20, age: 25, id: "m1" }
];

function calculateAverage(arr, key) {
  if (!arr.length) return 0;
  const sum = arr.reduce((s, a) => s + (a[key] || 0), 0);
  return (sum / arr.length).toFixed(1);
}

function findTopScorer(arr) {
  if (!arr.length) return null;
  return arr.reduce((max, p) => (p.pts > max.pts ? p : max), arr[0]).name;
}

export default function StatsTable() {
  const [players] = useState(initialPlayers);

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  React.useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm), 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const [rowColors, setRowColors] = useState("none"); // 'none','pares','impares'
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "none" });

  const [favorites, setFavorites] = useState([]);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  const filteredPlayers = useMemo(() => {
    let list = players.filter(p => p.name.toLowerCase().includes(debouncedSearch.toLowerCase()));
    if (showOnlyFavorites) list = list.filter(p => favorites.includes(p.id));
    if (sortConfig.key && sortConfig.direction !== "none") {
      list = [...list].sort((a, b) => {
        const aV = a[sortConfig.key];
        const bV = b[sortConfig.key];
        if (aV < bV) return sortConfig.direction === "asc" ? -1 : 1;
        if (aV > bV) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }
    return list;
  }, [players, debouncedSearch, showOnlyFavorites, favorites, sortConfig]);

  const stats = useMemo(() => ({
    total: filteredPlayers.length,
    avgAge: calculateAverage(filteredPlayers, "age"),
    topScorer: findTopScorer(filteredPlayers)
  }), [filteredPlayers]);

  const totalPages = Math.max(1, Math.ceil(filteredPlayers.length / itemsPerPage));
  const paginated = filteredPlayers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const toggleFavorite = (id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(p => p !== id) : [id, ...prev]);
  };

  const changeSort = (key) => {
    setSortConfig(prev => {
      if (prev.key === key) {
        if (prev.direction === "asc") return { key, direction: "desc" };
        if (prev.direction === "desc") return { key: null, direction: "none" };
      }
      return { key, direction: "asc" };
    });
  };

  return (
    <section className="players-table" aria-label="Tabla de jugadores">
      <div className="players-table__header">
        <h3>Jugadores</h3>
        <div className="players-table__controls">
          <input className="input" placeholder="Buscar..." value={searchTerm} onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }} />
          <button className="btn btn--ghost" onClick={() => { setShowOnlyFavorites(!showOnlyFavorites); setCurrentPage(1); }}>
            {showOnlyFavorites ? "Mostrar todos" : "Solo favoritos"}
          </button>
        </div>
      </div>

      <div className="players-table__stats">
        <div>Total: {stats.total}</div>
        <div>Edad Prom: {stats.avgAge}</div>
        <div>Top: {stats.topScorer}</div>
      </div>

      <table className="table" role="table">
        <thead>
          <tr>
            <th>Fav</th>
            <th onClick={() => changeSort("name")}>Jugador</th>
            <th onClick={() => changeSort("pts")}>Puntos</th>
            <th onClick={() => changeSort("reb")}>Rebotes</th>
            <th onClick={() => changeSort("ast")}>Asist</th>
            <th onClick={() => changeSort("ef")}>EF</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((p, i) => (
            <tr key={p.id} style={{ background: rowColors === "pares" && i % 2 === 0 ? "rgba(255,255,255,0.02)" : rowColors === "impares" && i % 2 !== 0 ? "rgba(255,255,255,0.02)" : "transparent" }}>
              <td>
                <button className="btn btn--ghost" onClick={() => toggleFavorite(p.id)}>
                  {favorites.includes(p.id) ? "★" : "☆"}
                </button>
              </td>
              <td>{p.name}</td>
              <td>{p.pts}</td>
              <td>{p.reb}</td>
              <td>{p.ast}</td>
              <td>{p.ef}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="players-table__footer">
        <div>
          <label>Filas: </label>
          <select value={rowColors} onChange={e => setRowColors(e.target.value)}>
            <option value="none">Ninguna</option>
            <option value="pares">Pares</option>
            <option value="impares">Impares</option>
          </select>
        </div>

        <div>
          <label>Items/página: </label>
          <select value={itemsPerPage} onChange={e => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}>
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </div>

        <div>
          <button className="btn btn--ghost" onClick={() => setCurrentPage(p => Math.max(1, p - 1))}>Prev</button>
          <span> {currentPage} / {totalPages} </span>
          <button className="btn btn--ghost" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}>Next</button>
        </div>
      </div>
    </section>
  );
}

