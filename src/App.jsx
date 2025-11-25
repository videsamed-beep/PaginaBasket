import { useState, useEffect } from "react";
import Header from "./components/Header";
import Scoreboard from "./components/Scoreboard";
import PerformanceCenter from "./components/PerformanceCenter";
import StatsTable from "./components/StatsTable";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) setDarkMode(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
    document.body.classList.toggle("light-mode", !darkMode);
  }, [darkMode]);

  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />

      <main className="main">
        <div className="container">
          <Scoreboard />

          <section className="two-col">
            <PerformanceCenter />
            <StatsTable />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
