import React from "react";

export default function Scoreboard() {
  return (
    <section className="scoreboard" role="region" aria-label="Marcador">
      <div className="scoreboard__team scoreboard__team--home">
        <h3 className="scoreboard__name">Home</h3>
        <div className="scoreboard__score">78</div>
        <div className="scoreboard__meta">Fouls: 3 • TO: 1</div>
      </div>

      <div className="scoreboard__center">
        <div className="scoreboard__period">Q4</div>
        <div className="scoreboard__timer">03:12</div>
      </div>

      <div className="scoreboard__team scoreboard__team--away">
        <h3 className="scoreboard__name">Away</h3>
        <div className="scoreboard__score">66</div>
        <div className="scoreboard__meta">Fouls: 2 • TO: 2</div>
      </div>
    </section>
  );
}
