@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

:root {
  --bg: #090b14;
  --surface: #111522;
  --surface2: #171c2c;
  --text: #f5f6ff;
  --muted: #9299ad;
  --purple: #a78bfa;
  --blue: #62a5ff;
  --border: rgba(255,255,255,.09);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: 'Inter', sans-serif;
  line-height: 1.6;
}

a {
  text-decoration: none;
  color: inherit;
}

button {
  font-family: inherit;
  cursor: pointer;
}

.navbar {
  height: 78px;
  padding: 0 8%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(9,11,20,.92);
  backdrop-filter: blur(15px);
}

.logo {
  font-size: 17px;
  font-weight: 900;
  letter-spacing: 1px;
}

.logo span {
  color: var(--purple);
}

.nav-links {
  display: flex;
  gap: 35px;
  color: var(--muted);
  font-size: 13px;
}

.nav-links a:hover,
footer a:hover {
  color: var(--purple);
}

.nav-button,
.main-button {
  background: var(--purple);
  color: #11101c;
  padding: 12px 21px;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 800;
  display: inline-block;
}

.hero {
  min-height: 590px;
  padding: 90px 10%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 50px;
  overflow: hidden;
}

.hero-content {
  max-width: 570px;
  position: relative;
  z-index: 2;
}

.eyebrow {
  color: var(--purple);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 3px;
}

.hero h1 {
  font-size: clamp(55px, 8vw, 100px);
  line-height: .98;
  font-weight: 900;
  letter-spacing: -5px;
  margin: 25px 0;
}

.hero h1 span,
.section-heading h2 span,
.about-section h2 span {
  color: var(--purple);
}

.hero-content > p,
.section-heading p,
.about-section p {
  color: var(--muted);
  max-width: 460px;
  font-size: 14px;
  margin-bottom: 28px;
}

.hero-stats {
  display: flex;
  gap: 45px;
  margin-top: 55px;
}

.hero-stats div {
  display: flex;
  flex-direction: column;
}

.hero-stats strong {
  font-size: 24px;
}

.hero-stats small {
  font-size: 9px;
  letter-spacing: 1px;
  color: var(--muted);
}

.hero-art {
  width: 350px;
  height: 350px;
  position: relative;
  flex-shrink: 0;
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(2px);
}

.orb-one {
  width: 270px;
  height: 270px;
  background: radial-gradient(circle, #7450d9, #29204b 60%, transparent 72%);
  top: 30px;
  left: 30px;
}

.orb-two {
  width: 170px;
  height: 170px;
  background: radial-gradient(circle, #398bdb, transparent 70%);
  right: 0;
  bottom: 0;
}

.game-symbol {
  position: absolute;
  top: 55px;
  left: 100px;
  font-size: 180px;
  color: white;
  text-shadow: 0 0 45px #a78bfa;
}

.floating-card {
  position: absolute;
  background: #20263a;
  border: 1px solid var(--border);
  padding: 12px 17px;
  border-radius: 10px;
  font-size: 11px;
  font-weight: 800;
  box-shadow: 0 15px 40px #0006;
}

.card-one {
  top: 20px;
  right: 0;
}

.card-two {
  bottom: 55px;
  left: 0;
  color: var(--purple);
}

.card-three {
  bottom: 0;
  right: 10px;
}

.games-section {
  padding: 100px 10%;
  background: #0c0f1a;
}

.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  margin-bottom: 40px;
}

.section-heading h2,
.about-section h2 {
  font-size: 42px;
  line-height: 1.15;
  margin: 12px 0;
  letter-spacing: -2px;
}

.game-count {
  font-size: 10px;
  letter-spacing: 2px;
  color: var(--muted);
}

.game-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.game-card {
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 28px;
  border-radius: 13px;
  transition: .3s;
  cursor: pointer;
}

.game-card:hover {
  transform: translateY(-7px);
  border-color: var(--purple);
  background: var(--surface2);
}

.game-icon {
  width: 55px;
  height: 55px;
  display: grid;
  place-items: center;
  font-size: 25px;
  font-weight: 900;
  border-radius: 12px;
  margin-bottom: 25px;
}

.purple { background: #382b63; color: #c4b5fd; }
.blue { background: #1e385d; color: #7db8ff; }
.pink { background: #522842; color: #ff9ed0; }
.orange { background: #55351f; color: #ffb978; font-size: 16px; }
.green { background: #1e473b; color: #7ce6b3; }
.yellow { background: #51451d; color: #f6df78; }

.game-category {
  font-size: 9px;
  letter-spacing: 2px;
  color: var(--purple);
  font-weight: 800;
}

.game-card h3 {
  font-size: 20px;
  margin: 9px 0;
}

.game-card p {
  color: var(--muted);
  font-size: 12px;
  min-height: 40px;
}

.game-card button {
  background: transparent;
  border: 0;
  color: white;
  font-size: 10px;
  font-weight: 800;
  margin-top: 22px;
}

.play-section {
  padding: 90px 10%;
  scroll-margin-top: 80px;
}

.play-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.play-header h2 {
  font-size: 32px;
  margin-top: 8px;
}

.back-button,
.game-action {
  border: 1px solid var(--border);
  background: var(--surface2);
  color: white;
  padding: 11px 17px;
  border-radius: 7px;
  font-size: 11px;
  font-weight: 700;
}

.game-container {
  min-height: 350px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 15px;
  padding: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

.empty-state {
  text-align: center;
  padding: 45px 10px;
}

.empty-state div {
  font-size: 55px;
}

.empty-state h3 {
  margin: 15px 0 5px;
}

.empty-state p {
  color: var(--muted);
  font-size: 13px;
}

.game-ui {
  width: 100%;
  max-width: 600px;
  text-align: center;
}

.game-ui h3 {
  margin-bottom: 12px;
  font-size: 23px;
}

.game-ui p {
  color: var(--muted);
  font-size: 13px;
  margin-bottom: 18px;
}

.game-board {
  display: grid;
  justify-content: center;
  gap: 8px;
  margin: 20px auto;
}

.memory-board {
  grid-template-columns: repeat(4, 65px);
}

.memory-card {
  width: 65px;
  height: 65px;
  background: #242b43;
  border: 1px solid #414b6c;
  color: white;
  border-radius: 9px;
  font-size: 25px;
}

.memory-card.open,
.memory-card.matched {
  background: #473776;
  border-color: var(--purple);
}

.memory-card.matched {
  opacity: .55;
}

.quiz-options {
  display: grid;
  gap: 10px;
  max-width: 430px;
  margin: 20px auto;
}

.quiz-options button {
  background: #20263a;
  border: 1px solid var(--border);
  color: white;
  padding: 14px;
  border-radius: 8px;
  text-align: left;
}

.quiz-options button:hover {
  border-color: var(--purple);
}

.quiz-options button:disabled {
  cursor: default;
  opacity: .8;
}

.tic-board {
  grid-template-columns: repeat(3, 85px);
}

.tic-cell {
  width: 85px;
  height: 85px;
  font-size: 35px;
  font-weight: 900;
  background: #20263a;
  border: 1px solid var(--border);
  border-radius: 9px;
  color: var(--purple);
}

.number-board {
  grid-template-columns: repeat(4, 65px);
  background: #080b13;
  padding: 8px;
  border-radius: 10px;
}

.number-cell {
  width: 65px;
  height: 65px;
  display: grid;
  place-items: center;
  background: #1a2031;
  border-radius: 7px;
  font-weight: 900;
  font-size: 20px;
  color: white;
}

.number-cell[data-value="2"] { background: #45415d; }
.number-cell[data-value="4"] { background: #5c4c7b; }
.number-cell[data-value="8"] { background: #7652a3; }
.number-cell[data-value="16"] { background: #365f91; }
.number-cell[data-value="32"] { background: #317c9d; }
.number-cell[data-value="64"] { background: #268c83; }
.number-cell[data-value="128"],
.number-cell[data-value="256"],
.number-cell[data-value="512"],
.number-cell[data-value="1024"],
.number-cell[data-value="2048"] {
  background: #a78bfa;
  color: #11101c;
}

.word-board {
  grid-template-columns: repeat(8, 38px);
}

.word-cell {
  width: 38px;
  height: 38px;
  background: #20263a;
  border: 1px solid var(--border);
  border-radius: 5px;
  color: white;
  font-weight: 800;
}

.word-cell.selected {
  background: #59428e;
}

.word-cell.found {
  background: #206d55;
  color: white;
}

.snake-canvas {
  width: min(100%, 360px);
  height: auto;
  background: #080b13;
  border: 2px solid #30394e;
  border-radius: 8px;
  touch-action: none;
}

.snake-controls {
  display: grid;
  grid-template-columns: repeat(3, 48px);
  justify-content: center;
  gap: 5px;
  margin: 15px auto;
}

.snake-controls button {
  background: #252d43;
  color: white;
  border: 1px solid var(--border);
  border-radius: 7px;
  padding: 10px;
}

.snake-controls .empty {
  visibility: hidden;
}

.score-line {
  color: var(--purple) !important;
  font-weight: 800;
  margin: 15px 0;
}

.about-section {
  padding: 100px 10%;
  text-align: center;
  background: radial-gradient(ellipse at center, #1d1834, #090b14 70%);
}

.about-section p {
  margin: 15px auto 0;
}

footer {
  min-height: 90px;
  padding: 25px 8%;
  border-top: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

footer p,
footer > a:last-child {
  font-size: 11px;
  color: var(--muted);
}

@media(max-width: 850px) {
  .hero {
    padding: 70px 7%;
  }

  .hero-art {
    width: 250px;
    height: 280px;
  }

  .game-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .games-section,
  .play-section {
    padding-left: 7%;
    padding-right: 7%;
  }
}

@media(max-width: 600px) {
  .navbar {
    padding: 0 5%;
    height: 65px;
  }

  .nav-links {
    display: none;
  }

  .nav-button {
    padding: 9px 12px;
    font-size: 10px;
  }

  .hero {
    min-height: auto;
    padding: 65px 7%;
    flex-direction: column;
    align-items: flex-start;
  }

  .hero h1 {
    font-size: 61px;
    letter-spacing: -3px;
  }

  .hero-art {
    align-self: center;
    margin-top: 5px;
  }

  .hero-stats {
    gap: 25px;
  }

  .section-heading {
    display: block;
  }

  .game-count {
    display: inline-block;
    margin-top: 5px;
  }

  .section-heading h2,
  .about-section h2 {
    font-size: 35px;
  }

  .game-grid {
    grid-template-columns: 1fr;
  }

  .play-section {
    padding-top: 60px;
    padding-bottom: 60px;
  }

  .play-header {
    align-items: flex-start;
    gap: 10px;
    flex-direction: column;
  }

  .game-container {
    padding: 15px 8px;
  }

  .memory-board {
    grid-template-columns: repeat(4, 55px);
  }

  .memory-card {
    width: 55px;
    height: 55px;
  }

  .tic-board {
    grid-template-columns: repeat(3, 75px);
  }

  .tic-cell {
    width: 75px;
    height: 75px;
  }

  .number-board {
    grid-template-columns: repeat(4, 55px);
  }

  .number-cell {
    width: 55px;
    height: 55px;
  }

  .word-board {
    grid-template-columns: repeat(8, 34px);
    gap: 4px;
  }

  .word-cell {
    width: 34px;
    height: 34px;
  }

  footer {
    flex-direction: column;
    text-align: center;
  }
}
