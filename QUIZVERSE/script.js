
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

:root {
  --bg: #080914;
  --surface: #111426;
  --surface2: #191d35;
  --purple: #a78bfa;
  --purple-light: #c4b5fd;
  --blue: #60a5fa;
  --text: #f8f7ff;
  --muted: #9296ad;
  --border: rgba(167,139,250,.16);
  --glow: rgba(139,92,246,.22);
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
  background:
    radial-gradient(ellipse at 75% 10%, #21183d 0%, transparent 35%),
    radial-gradient(ellipse at 10% 50%, #111a32 0%, transparent 35%),
    var(--bg);
  color: var(--text);
  font-family: 'Inter', sans-serif;
  line-height: 1.6;
  overflow-x: hidden;
}

a {
  text-decoration: none;
  color: inherit;
}

button {
  font-family: inherit;
  cursor: pointer;
  transition: .25s ease;
}

/* NAVIGATION */

.navbar {
  height: 78px;
  padding: 0 9%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(8,9,20,.88);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border);
}

.logo {
  font-size: 19px;
  font-weight: 900;
  letter-spacing: 1.5px;
}

.logo span {
  color: var(--purple);
  text-shadow: 0 0 20px var(--purple);
}

.nav-links {
  display: flex;
  gap: 35px;
  color: var(--muted);
  font-size: 13px;
}

.nav-links a {
  transition: .3s;
}

.nav-links a:hover {
  color: var(--purple-light);
  text-shadow: 0 0 12px var(--purple);
}

.nav-button,
.main-button {
  background: linear-gradient(135deg, #a78bfa, #7c5ce7);
  color: #100d20;
  padding: 12px 22px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 800;
  display: inline-block;
  box-shadow: 0 0 25px rgba(167,139,250,.2);
}

.nav-button:hover,
.main-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 0 30px rgba(167,139,250,.45);
}

/* HERO */

.hero {
  min-height: 620px;
  padding: 100px 10%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 50px;
  overflow: hidden;
  position: relative;
}

.hero::before {
  content: "";
  position: absolute;
  width: 450px;
  height: 450px;
  background: var(--glow);
  filter: blur(100px);
  right: 10%;
  top: 10%;
  border-radius: 50%;
}

.hero-content {
  max-width: 590px;
  position: relative;
  z-index: 2;
}

.eyebrow {
  color: var(--purple-light);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 4px;
}

.hero h1 {
  font-size: clamp(55px, 8vw, 105px);
  line-height: .98;
  font-weight: 900;
  letter-spacing: -5px;
  margin: 25px 0;
}

.hero h1 span,
.section-heading h2 span,
.about-section h2 span {
  color: var(--purple);
  text-shadow: 0 0 30px rgba(167,139,250,.3);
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
  font-size: 26px;
  color: var(--purple-light);
}

.hero-stats small {
  font-size: 9px;
  letter-spacing: 1.5px;
  color: var(--muted);
}

/* HERO GRAPHIC */

.hero-art {
  width: 350px;
  height: 350px;
  position: relative;
  flex-shrink: 0;
  animation: floating 5s ease-in-out infinite;
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(3px);
}

.orb-one {
  width: 280px;
  height: 280px;
  background: radial-gradient(circle, #9b72ff, #35245e 55%, transparent 73%);
  top: 25px;
  left: 25px;
  box-shadow: 0 0 80px rgba(139,92,246,.2);
}

.orb-two {
  width: 190px;
  height: 190px;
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
  background: rgba(30,35,60,.9);
  border: 1px solid var(--border);
  padding: 12px 17px;
  border-radius: 10px;
  font-size: 11px;
  font-weight: 800;
  box-shadow: 0 15px 40px #0008;
  backdrop-filter: blur(12px);
}

.card-one {
  top: 20px;
  right: 0;
}

.card-two {
  bottom: 55px;
  left: 0;
  color: var(--purple-light);
}

.card-three {
  bottom: 0;
  right: 10px;
}

@keyframes floating {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-14px); }
}

/* GAMES SECTION */

.games-section {
  padding: 110px 10%;
  background: rgba(12,14,28,.8);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  margin-bottom: 45px;
}

.section-heading h2,
.about-section h2 {
  font-size: 44px;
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
  gap: 22px;
}

.game-card {
  position: relative;
  overflow: hidden;
  background: linear-gradient(145deg, #171a30, #101323);
  border: 1px solid var(--border);
  padding: 30px;
  border-radius: 16px;
  transition: .35s ease;
  cursor: pointer;
}

.game-card::before {
  content: "";
  position: absolute;
  width: 130px;
  height: 130px;
  background: var(--glow);
  filter: blur(50px);
  right: -60px;
  top: -60px;
  opacity: 0;
  transition: .4s;
}

.game-card:hover {
  transform: translateY(-8px);
  border-color: var(--purple);
  box-shadow: 0 15px 45px rgba(139,92,246,.13);
  background: linear-gradient(145deg, #20213d, #14172a);
}

.game-card:hover::before {
  opacity: 1;
}

.game-icon {
  width: 58px;
  height: 58px;
  display: grid;
  place-items: center;
  font-size: 25px;
  font-weight: 900;
  border-radius: 14px;
  margin-bottom: 25px;
  box-shadow: 0 8px 25px rgba(0,0,0,.2);
}

.purple {
  background: #382b63;
  color: #c4b5fd;
}

.blue {
  background: #1e385d;
  color: #7db8ff;
}

.pink {
  background: #522842;
  color: #ff9ed0;
}

.orange {
  background: #55351f;
  color: #ffb978;
  font-size: 16px;
}

.green {
  background: #1e473b;
  color: #7ce6b3;
}

.yellow {
  background: #51451d;
  color: #f6df78;
}

.game-category {
  font-size: 9px;
  letter-spacing: 2px;
  color: var(--purple-light);
  font-weight: 800;
}

.game-card h3 {
  font-size: 20px;
  margin: 10px 0;
}

.game-card p {
  color: var(--muted);
  font-size: 12px;
  min-height: 40px;
}

.game-card button {
  background: transparent;
  border: 0;
  color: var(--purple-light);
  font-size: 11px;
  font-weight: 800;
  margin-top: 22px;
}

.game-card button:hover {
  color: white;
  transform: translateX(5px);
}

/* PLAY SECTION */

.play-section {
  padding: 100px 10%;
  scroll-margin-top: 90px;
}

.play-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 28px;
}

.play-header h2 {
  font-size: 34px;
  margin-top: 8px;
}

.back-button,
.game-action {
  border: 1px solid var(--border);
  background: #191d35;
  color: white;
  padding: 12px 19px;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 700;
}

.back-button:hover,
.game-action:hover {
  background: #30264d;
  border-color: var(--purple);
  color: var(--purple-light);
}

.game-container {
  min-height: 380px;
  background:
    radial-gradient(ellipse at center, rgba(104,75,170,.12), transparent 70%),
    #111426;
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 35px;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0,0,0,.2);
}

.empty-state {
  text-align: center;
  padding: 45px 10px;
}

.empty-state div {
  font-size: 60px;
  filter: drop-shadow(0 0 20px var(--purple));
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
  font-size: 24px;
}

.game-ui p {
  color: var(--muted);
  font-size: 13px;
  margin-bottom: 18px;
}

/* GAME BOARDS */

.game-board {
  display: grid;
  justify-content: center;
  gap: 8px;
  margin: 22px auto;
}

.memory-board {
  grid-template-columns: repeat(4, 65px);
}

.memory-card {
  width: 65px;
  height: 65px;
  background: #252a48;
  border: 1px solid #42466c;
  color: white;
  border-radius: 10px;
  font-size: 25px;
}

.memory-card:hover {
  border-color: var(--purple);
  box-shadow: 0 0 15px var(--glow);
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
  gap: 11px;
  max-width: 430px;
  margin: 22px auto;
}

.quiz-options button {
  background: #20263e;
  border: 1px solid var(--border);
  color: white;
  padding: 15px;
  border-radius: 9px;
  text-align: left;
}

.quiz-options button:hover {
  border-color: var(--purple);
  background: #292445;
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
  background: #20263e;
  border: 1px solid var(--border);
  border-radius: 10px;
  color: var(--purple);
}

.tic-cell:hover {
  background: #30264d;
  border-color: var(--purple);
}

.number-board {
  grid-template-columns: repeat(4, 65px);
  background: #080b13;
  padding: 9px;
  border-radius: 12px;
}

.number-cell {
  width: 65px;
  height: 65px;
  display: grid;
  place-items: center;
  background: #1a2031;
  border-radius: 8px;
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
  background: var(--purple);
  color: #11101c;
}

.word-board {
  grid-template-columns: repeat(8, 38px);
}

.word-cell {
  width: 38px;
  height: 38px;
  background: #20263e;
  border: 1px solid var(--border);
  border-radius: 6px;
  color: white;
  font-weight: 800;
}

.word-cell:hover {
  border-color: var(--purple);
}

.word-cell.selected {
  background: #59428e;
}

.word-cell.found {
  background: #206d55;
  color: white;
}

/* SNAKE */

.snake-canvas {
  width: min(100%, 360px);
  height: auto;
  background: #080b13;
  border: 2px solid #48416e;
  border-radius: 10px;
  touch-action: none;
}

.snake-controls {
  display: grid;
  grid-template-columns: repeat(3, 48px);
  justify-content: center;
  gap: 5px;
  margin: 18px auto;
}

.snake-controls button {
  background: #252d43;
  color: white;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 11px;
}

.snake-controls button:hover {
  background: #59428e;
}

.snake-controls .empty {
  visibility: hidden;
}

.score-line {
  color: var(--purple-light) !important;
  font-weight: 800;
  margin: 15px 0;
}

/* ABOUT */

.about-section {
  padding: 110px 10%;
  text-align: center;
  background:
    radial-gradient(ellipse at center, #29204a, transparent 70%),
    #090b14;
  border-top: 1px solid var(--border);
}

.about-section p {
  margin: 15px auto 0;
}

/* FOOTER */

footer {
  min-height: 95px;
  padding: 25px 9%;
  border-top: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  background: #080914;
}

footer p,
footer > a:last-child {
  font-size: 11px;
  color: var(--muted);
}

footer a:hover {
  color: var(--purple-light);
}

/* RESPONSIVE */

@media(max-width: 950px) {
  .hero {
    padding: 80px 7%;
  }

  .hero-art {
    width: 280px;
    height: 290px;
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

@media(max-width: 650px) {
  .navbar {
    padding: 0 5%;
    height: 68px;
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
    font-size: 60px;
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
    padding-top: 65px;
    padding-bottom: 65px;
  }

  .play-header {
    align-items: flex-start;
    gap: 12px;
    flex-direction: column;
  }

  .game-container {
    padding: 18px 8px;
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

@media(prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
}
