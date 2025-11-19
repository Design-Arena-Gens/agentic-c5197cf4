function GridPreview() {
  const rows = 10;
  const cols = 10;
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  const seededWords = [
    { word: "PUZZLE", row: 1, col: 1, dir: "across" as const },
    { word: "SEARCH", row: 4, col: 2, dir: "down" as const },
    { word: "WORDS", row: 7, col: 5, dir: "diagonal" as const },
  ];

  const grid: string[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => letters[Math.floor(Math.random() * letters.length)])
  );

  // place words
  for (const { word, row, col, dir } of seededWords) {
    for (let i = 0; i < word.length; i++) {
      const r = dir === "down" ? row + i : dir === "diagonal" ? row + i : row;
      const c = dir === "across" ? col + i : dir === "diagonal" ? col + i : col;
      if (r < rows && c < cols) grid[r][c] = word[i];
    }
  }

  return (
    <div className="grid-preview" role="img" aria-label="Sample word search grid">
      {grid.map((r, ri) => (
        <div key={ri} className="grid-row">
          {r.map((ch, ci) => {
            const isWordCell = seededWords.some(({ word, row, col, dir }) => {
              for (let i = 0; i < word.length; i++) {
                const rr = dir === "down" ? row + i : dir === "diagonal" ? row + i : row;
                const cc = dir === "across" ? col + i : dir === "diagonal" ? col + i : col;
                if (rr === ri && cc === ci) return true;
              }
              return false;
            });
            return (
              <span key={ci} className={"cell" + (isWordCell ? " word" : "")}>{ch}</span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1 className="hero-title">Beautiful Word Search Puzzles</h1>
            <p className="hero-sub">
              Play themed grids, daily challenges, and smart difficulty levels ? right in your browser.
            </p>
            <div className="hero-cta">
              <a href="#cta" className="btn btn-primary">Start Playing</a>
              <a href="#features" className="btn btn-ghost">Learn More</a>
            </div>
            <ul className="hero-stats" aria-label="Site features">
              <li><strong>1000+</strong> themed words</li>
              <li><strong>Daily</strong> puzzle mode</li>
              <li><strong>Adaptive</strong> difficulty</li>
            </ul>
          </div>
          <div className="hero-visual">
            <div className="glass">
              <GridPreview />
            </div>
            <div className="word-list">
              <h3>Words to Find</h3>
              <div className="tag-list">
                <span className="tag">PUZZLE</span>
                <span className="tag">SEARCH</span>
                <span className="tag">WORDS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="features">
        <div className="container">
          <h2>Made for quick, delightful play</h2>
          <div className="feature-grid">
            <div className="card">
              <div className="card-icon">??</div>
              <h3>Daily Challenge</h3>
              <p>A fresh puzzle every day. Compare with friends.</p>
            </div>
            <div className="card">
              <div className="card-icon">??</div>
              <h3>Smart Difficulty</h3>
              <p>Pick Easy, Medium, Hard ? or let us adapt to you.</p>
            </div>
            <div className="card">
              <div className="card-icon">??</div>
              <h3>Clean Design</h3>
              <p>Readable grid with subtle highlights and keyboard support.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="themes" className="themes">
        <div className="container">
          <h2>Browse by theme</h2>
          <div className="chips">
            <a className="chip" href="#">Animals</a>
            <a className="chip" href="#">Foods</a>
            <a className="chip" href="#">Cities</a>
            <a className="chip" href="#">Science</a>
            <a className="chip" href="#">Sports</a>
            <a className="chip" href="#">Movies</a>
            <a className="chip" href="#">Music</a>
            <a className="chip" href="#">Nature</a>
          </div>
        </div>
      </section>

      <section id="cta" className="cta">
        <div className="container cta-inner">
          <div>
            <h2>Ready to find your first word?</h2>
            <p>Jump into a quick game or tackle today?s challenge.</p>
          </div>
          <div className="cta-actions">
            <a className="btn btn-primary" href="#">Play Quick Game</a>
            <a className="btn btn-secondary" href="#">Daily Puzzle</a>
          </div>
        </div>
      </section>
    </>
  );
}
