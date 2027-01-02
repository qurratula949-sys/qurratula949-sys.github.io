const $ = (id) => document.getElementById(id);
const container = $("gameContainer");

let soundOn = true;
let audioContext = null;
let cleanupGame = () => {};
let totalXP = Number(localStorage.getItem("qplay_xp") || 0);
let scores = JSON.parse(localStorage.getItem("qplay_scores") || "[]");
let achievements = JSON.parse(localStorage.getItem("qplay_achievements") || "[]");
let gamesPlayed = Number(localStorage.getItem("qplay_games") || 0);

const badgeData = [
  ["🎮","First Play","Selesaikan game pertama."],
  ["⚡","Speed Master","Dapatkan skor 100 atau lebih."],
  ["🧠","Brain Power","Selesaikan Memory Matrix."],
  ["🏆","High Scorer","Kumpulkan 500 XP."],
  ["🚀","Level Up","Capai level 3."],
  ["🌟","Arcade Explorer","Mainkan minimal 4 game berbeda."]
];

const playedGames = JSON.parse(localStorage.getItem("qplay_played") || "[]");

function saveData(){
  localStorage.setItem("qplay_xp",totalXP);
  localStorage.setItem("qplay_scores",JSON.stringify(scores));
  localStorage.setItem("qplay_achievements",JSON.stringify(achievements));
  localStorage.setItem("qplay_games",gamesPlayed);
  localStorage.setItem("qplay_played",JSON.stringify(playedGames));
}

function playSound(freq=440,duration=.1){
  if(!soundOn) return;
  try{
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    if(audioContext.state==="suspended") audioContext.resume();
    const oscillator=audioContext.createOscillator();
    const gain=audioContext.createGain();
    oscillator.type="sine";
    oscillator.frequency.value=freq;
    gain.gain.setValueAtTime(.07,audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001,audioContext.currentTime+duration);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime+duration);
  }catch(e){}
}

$("soundToggle").addEventListener("click",()=>{
  soundOn=!soundOn;
  $("soundToggle").textContent=soundOn?"♫ SOUND ON":"♫ SOUND OFF";
  playSound(600);
});

function levelInfo(){
  const level=Math.floor(totalXP/100)+1;
  return {level,progress:totalXP%100};
}

function updateProfile(){
  const {level,progress}=levelInfo();
  $("heroLevel").textContent=String(level).padStart(2,"0");
  $("heroPoints").textContent=totalXP;
  $("totalXP").textContent=totalXP;
  $("xpText").textContent=`${progress} / 100 XP`;
  $("xpBar").style.width=progress+"%";
  $("levelLabel").textContent=`Level ${level} • ${level<3?"Beginner":level<6?"Explorer":"Arcade Master"}`;
  $("playerName").textContent="PLAYER ONE";
}

function unlock(id){
  if(achievements.includes(id)) return;
  achievements.push(id);
  saveData();
  renderAchievements();
  playSound(850,.2);
  alert("🏆 Achievement unlocked: "+badgeData[id][1]);
}

function checkAchievements(score,game){
  if(gamesPlayed>=1) unlock(0);
  if(score>=100) unlock(1);
  if(game==="memory") unlock(2);
  if(totalXP>=500) unlock(3);
  if(levelInfo().level>=3) unlock(4);
  if(playedGames.length>=4) unlock(5);
}

function addScore(game,score){
  score=Math.max(0,Math.floor(Number(score)||0));
  if(score<=0) return;
  totalXP+=score;
  gamesPlayed++;
  if(!playedGames.includes(game)) playedGames.push(game);
  scores.push({game,score,date:new Date().toLocaleDateString("id-ID")});
  scores.sort((a,b)=>b.score-a.score);
  scores=scores.slice(0,10);
  saveData();
  updateProfile();
  renderLeaderboard();
  checkAchievements(score,game);
}

function renderLeaderboard(){
  const list=$("leaderboardList");
  if(!scores.length){
    list.innerHTML='<div class="empty-ranking">No scores yet. Play a game to enter the leaderboard!</div>';
    return;
  }
  list.innerHTML=scores.map((s,i)=>`
    <div class="leader-row">
      <span class="rank-number">#${i+1}</span>
      <span>PLAYER ONE</span>
      <span>${s.game}</span>
      <span>${s.score} XP</span>
    </div>`).join("");
}

function renderAchievements(){
  $("achievementGrid").innerHTML=badgeData.map((b,i)=>`
    <div class="achievement ${achievements.includes(i)?"unlocked":""}">
      <div class="achievement-icon">${b[0]}</div>
      <h4>${b[1]}</h4>
      <p>${b[2]}</p>
      <p>${achievements.includes(i)?"✓ UNLOCKED":"🔒 LOCKED"}</p>
    </div>`).join("");
}

function gameShell(title,description,content){
  $("gameTitle").innerHTML=title;
  $("gameSubtitle").textContent=description;
  container.innerHTML=`<div class="game-ui">${content}</div>`;
  $("play").scrollIntoView({behavior:"smooth",block:"start"});
}

function closeGame(){
  cleanupGame();
  cleanupGame=()=>{};
  $("gameTitle").innerHTML='Game <span>Station.</span>';
  $("gameSubtitle").textContent="Choose a game to begin your mission.";
  container.innerHTML='<div class="empty-state"><div class="empty-icon">🎮</div><h3>Ready Player One?</h3><p>Select one of the games above and start collecting XP.</p></div>';
}

function openGame(name){
  cleanupGame();
  cleanupGame=()=>{};
  playSound(500);
  const games={
    memory:memoryGame,
    reaction:reactionGame,
    quiz:quizGame,
    tictactoe:ticTacToe,
    "2048":game2048,
    snake:snakeGame,
    space:spaceGame,
    color:colorGame,
    blocks:blocksGame,
    word:wordScrambleGame,
    smash:pixelSmashGame,
    maze:mazeRunnerGame
  };
  if(games[name]) games[name]();
}

window.openGame=openGame;
window.closeGame=closeGame;


// ==========================================
// 1. MEMORY MATRIX
// ==========================================

function memoryGame(){
  const symbols=["🚀","💎","🎮","⚡","🌙","👾","🔮","⭐"];
  let cards=[...symbols,...symbols].sort(()=>Math.random()-.5);
  let flipped=[],matched=[],moves=0,locked=false;
  let finished=false;

  gameShell("Memory <span>Matrix.</span>","Find all matching pairs.",`
    <div class="score-line">
      <span>MOVES: <b id="memMoves">0</b></span>
      <span>PAIRS: <b id="memPairs">0/8</b></span>
    </div>
    <div class="memory-board" id="memoryBoard"></div>
    <p class="game-status" id="memStatus">Find the matching symbols!</p>
    <button class="game-action" id="memRestart">RESTART GAME</button>
  `);

  function render(){
    $("memoryBoard").innerHTML=cards.map((c,i)=>`
      <button class="memory-card ${matched.includes(i)?"matched":""} ${flipped.includes(i)?"flipped":""}" data-index="${i}">
        ${flipped.includes(i)||matched.includes(i)?c:"?"}
      </button>`).join("");

    $("memoryBoard").querySelectorAll("button").forEach(btn=>{
      btn.addEventListener("click",()=>flip(Number(btn.dataset.index)));
    });
  }

  function flip(i){
    if(locked||finished||flipped.includes(i)||matched.includes(i)) return;

    flipped.push(i);
    playSound(500);
    render();

    if(flipped.length===2){
      moves++;
      $("memMoves").textContent=moves;
      locked=true;

      if(cards[flipped[0]]===cards[flipped[1]]){
        matched.push(...flipped);
        flipped=[];
        locked=false;
        $("memPairs").textContent=matched.length/2+"/8";
        render();

        if(matched.length===16){
          finished=true;
          const points=Math.max(30,150-moves*5);
          $("memStatus").textContent=`Amazing! You earned ${points} XP.`;
          addScore("Memory Matrix",points);
        }
      }else{
        setTimeout(()=>{
          flipped=[];
          locked=false;
          render();
        },750);
      }
    }
  }

  function restart(){
    cards=[...symbols,...symbols].sort(()=>Math.random()-.5);
    flipped=[];
    matched=[];
    moves=0;
    locked=false;
    finished=false;
    $("memMoves").textContent="0";
    $("memPairs").textContent="0/8";
    $("memStatus").textContent="Find the matching symbols!";
    render();
  }

  $("memRestart").addEventListener("click",restart);
  render();
}


// ==========================================
// 2. SPEED REACTOR
// ==========================================

function reactionGame(){
  let state="ready",startTime=0,timer=null,attempt=0;

  gameShell("Speed <span>Reactor.</span>","Wait for green, then click as fast as you can.",`
    <div class="score-line">
      <span>ROUND: <b id="reactRound">1/3</b></span>
      <span>BEST: <b id="reactBest">—</b></span>
    </div>
    <button id="reactArea" style="width:100%;max-width:450px;height:190px;border-radius:15px;border:1px solid #7662b5;background:#282047;color:white;font-size:20px;font-weight:900;margin:15px auto;display:block">
      PRESS TO START
    </button>
    <p class="game-status" id="reactStatus">Click the area and wait for green.</p>
    <button class="game-action" id="reactRestart">RESTART</button>
  `);

  let times=[];
  const area=$("reactArea");

  function begin(){
    clearTimeout(timer);
    state="waiting";
    area.style.background="#8b263e";
    area.textContent="WAIT...";
    $("reactStatus").textContent="Wait until the screen turns green.";

    timer=setTimeout(()=>{
      state="go";
      startTime=performance.now();
      area.style.background="#087e61";
      area.textContent="CLICK NOW!";
    },1200+Math.random()*2500);
  }

  area.addEventListener("click",()=>{
    if(state==="ready"||state==="done"){
      if(state==="done") return;
      begin();
    }else if(state==="waiting"){
      clearTimeout(timer);
      state="ready";
      area.style.background="#65304b";
      area.textContent="TOO EARLY!";
      $("reactStatus").textContent="Too early! Click to try again.";
    }else if(state==="go"){
      const ms=Math.round(performance.now()-startTime);
      times.push(ms);
      attempt++;
      playSound(750);
      $("reactRound").textContent=Math.min(attempt+1,3)+"/3";
      $("reactBest").textContent=Math.min(...times)+" ms";
      area.style.background="#282047";
      area.textContent=ms+" ms";

      if(attempt>=3){
        state="done";
        const average=times.reduce((a,b)=>a+b,0)/times.length;
        const points=Math.max(10,Math.round(300-average/2));
        $("reactStatus").textContent=`Average: ${Math.round(average)} ms • ${points} XP earned!`;
        addScore("Speed Reactor",points);
      }else{
        state="ready";
        $("reactStatus").textContent="Click again for the next round.";
      }
    }
  });

  $("reactRestart").addEventListener("click",()=>{
    clearTimeout(timer);
    times=[];
    attempt=0;
    state="ready";
    $("reactRound").textContent="1/3";
    $("reactBest").textContent="—";
    area.style.background="#282047";
    area.textContent="PRESS TO START";
    $("reactStatus").textContent="Click the area and wait for green.";
  });

  cleanupGame=()=>clearTimeout(timer);
}


// ==========================================
// 3. QUIZ GALAXY
// ==========================================

function quizGame(){
  const questions=[
    ["Planet terbesar di tata surya?","Jupiter",["Mars","Jupiter","Venus","Bumi"]],
    ["Hasil dari 12 × 8?","96",["86","92","96","108"]],
    ["Ibukota Jepang?","Tokyo",["Seoul","Tokyo","Beijing","Bangkok"]],
    ["Simbol kimia air?","H₂O",["CO₂","O₂","H₂O","NaCl"]],
    ["Organ utama untuk bernapas?","Paru-paru",["Jantung","Paru-paru","Ginjal","Hati"]],
    ["Benua terbesar di dunia?","Asia",["Afrika","Eropa","Asia","Australia"]],
    ["Bahasa utama untuk struktur web?","HTML",["HTML","SQL","Python","C++"]],
    ["Berapa sisi pada segi enam?","6",["5","6","7","8"]]
  ];

  let order=questions.map((_,i)=>i).sort(()=>Math.random()-.5).slice(0,5);
  let index=0,score=0,answered=false;

  gameShell("Quiz <span>Galaxy.</span>","Five questions. How much do you know?",`
    <div class="score-line">
      <span>QUESTION: <b id="quizProgress">1/5</b></span>
      <span>SCORE: <b id="quizScore">0</b></span>
    </div>
    <h3 id="quizQuestion"></h3>
    <div class="quiz-options" id="quizOptions"></div>
    <p class="game-status" id="quizStatus">Choose the correct answer.</p>
    <button class="game-action" id="quizNext" style="display:none">NEXT QUESTION →</button>
    <button class="game-action alt" id="quizRestart">RESTART QUIZ</button>
  `);

  function render(){
    answered=false;
    const q=questions[order[index]];
    $("quizProgress").textContent=(index+1)+"/5";
    $("quizScore").textContent=score;
    $("quizQuestion").textContent=q[0];
    $("quizStatus").textContent="Choose the correct answer.";
    $("quizNext").style.display="none";
    $("quizOptions").innerHTML=q[2].map(x=>`<button>${x}</button>`).join("");

    $("quizOptions").querySelectorAll("button").forEach(btn=>{
      btn.addEventListener("click",()=>answer(btn,q[1]));
    });
  }

  function answer(btn,correct){
    if(answered)return;
    answered=true;

    const all=$("quizOptions").querySelectorAll("button");
    all.forEach(b=>{
      b.disabled=true;
      if(b.textContent===correct)b.classList.add("correct");
    });

    if(btn.textContent===correct){
      score+=20;
      $("quizStatus").textContent="✓ Correct! +20 points";
      playSound(700);
    }else{
      btn.classList.add("wrong");
      $("quizStatus").textContent="Not quite! The answer is "+correct+".";
    }

    $("quizScore").textContent=score;
    $("quizNext").style.display="inline-block";
  }

  $("quizNext").addEventListener("click",()=>{
    index++;

    if(index>=5){
      $("quizQuestion").textContent="Quiz completed!";
      $("quizOptions").innerHTML="";
      $("quizStatus").textContent=`Your final score: ${score}/100.`;
      $("quizNext").style.display="none";
      addScore("Quiz Galaxy",score);
    }else{
      render();
    }
  });

  $("quizRestart").addEventListener("click",()=>{
    index=0;
    score=0;
    order=questions.map((_,i)=>i).sort(()=>Math.random()-.5).slice(0,5);
    render();
  });

  render();
}


// ==========================================
// 4. TIC TAC TOE
// ==========================================

function ticTacToe(){
  let board=Array(9).fill("");
  let turn="X",finished=false;

  const wins=[
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  gameShell("Tic Tac <span>Toe.</span>","Two players. Take turns and get three in a row.",`
    <div class="score-line">
      <span>PLAYER 1: <b>X</b></span>
      <span>PLAYER 2: <b>O</b></span>
    </div>
    <p class="game-status" id="ticStatus">Player X's turn.</p>
    <div class="tic-board" id="ticBoard"></div>
    <button class="game-action" id="ticRestart">NEW ROUND</button>
  `);

  function render(){
    $("ticBoard").innerHTML=board.map((v,i)=>`
      <button class="tic-cell" data-i="${i}">${v}</button>
    `).join("");

    $("ticBoard").querySelectorAll("button").forEach(btn=>{
      btn.addEventListener("click",()=>move(Number(btn.dataset.i)));
    });
  }

  function move(i){
    if(board[i]||finished)return;

    board[i]=turn;
    playSound(turn==="X"?550:680);

    const win=wins.find(line=>line.every(n=>board[n]===turn));

    if(win){
      finished=true;
      $("ticStatus").textContent=`Player ${turn} wins!`;
      render();
      addScore("Tic Tac Toe",50);
      return;
    }

    if(board.every(Boolean)){
      finished=true;
      $("ticStatus").textContent="It's a draw!";
    }else{
      turn=turn==="X"?"O":"X";
      $("ticStatus").textContent=`Player ${turn}'s turn.`;
    }

    render();
  }

  function restart(){
    board=Array(9).fill("");
    turn="X";
    finished=false;
    $("ticStatus").textContent="Player X's turn.";
    render();
  }

  $("ticRestart").addEventListener("click",restart);
  render();
}


// ==========================================
// 5. NEON 2048
// ==========================================

function game2048(){
  let board=Array(16).fill(0),score=0,finished=false;

  function spawn(){
    const empty=board.map((v,i)=>v===0?i:-1).filter(i=>i>=0);

    if(empty.length){
      const i=empty[Math.floor(Math.random()*empty.length)];
      board[i]=Math.random()<.9?2:4;
    }
  }

  spawn();
  spawn();

  gameShell("Neon <span>2048.</span>","Use arrow keys or buttons to merge matching tiles.",`
    <div class="score-line">
      <span>SCORE: <b id="numScore">0</b></span>
      <span>TARGET: <b>2048</b></span>
    </div>
    <div class="number-board" id="numberBoard"></div>
    <p class="game-status" id="numStatus">Merge matching numbers!</p>
    <div>
      <button class="game-action alt" data-dir="left">←</button>
      <button class="game-action alt" data-dir="up">↑</button>
      <button class="game-action alt" data-dir="down">↓</button>
      <button class="game-action alt" data-dir="right">→</button>
    </div>
    <button class="game-action" id="numRestart">NEW GAME</button>
  `);

  function render(){
    $("numberBoard").innerHTML=board.map(v=>`
      <div class="number-cell ${v?"filled":""}">${v||""}</div>
    `).join("");

    $("numScore").textContent=score;
  }

  function collapse(line){
    let a=line.filter(v=>v!==0),out=[];

    for(let i=0;i<a.length;i++){
      if(a[i]===a[i+1]){
        out.push(a[i]*2);
        score+=a[i]*2;
        i++;
      }else{
        out.push(a[i]);
      }
    }

    while(out.length<4)out.push(0);
    return out;
  }

  function move(dir){
    if(finished)return;

    const old=board.join(",");
    let next=Array(16).fill(0);

    for(let r=0;r<4;r++){
      let line=[];

      for(let c=0;c<4;c++){
        line.push(board[r*4+c]);
      }

      if(dir==="right")line.reverse();

      if(dir==="up"||dir==="down"){
        line=[];

        for(let c=0;c<4;c++){
          line.push(board[c*4+r]);
        }

        if(dir==="down")line.reverse();
      }

      let result=collapse(line);

      if(dir==="right"||dir==="down")result.reverse();

      for(let c=0;c<4;c++){
        if(dir==="up"||dir==="down"){
          next[c*4+r]=result[c];
        }else{
          next[r*4+c]=result[c];
        }
      }
    }

    if(next.join(",")===old)return;

    board=next;
    spawn();
    render();
    playSound(400+Math.min(score,500));

    if(board.includes(2048)){
      finished=true;
      $("numStatus").textContent="2048 reached! Fantastic!";
      addScore("Neon 2048",Math.max(50,score));
    }else if(!canMove()){
      finished=true;
      $("numStatus").textContent="No more moves. Start a new game!";
      addScore("Neon 2048",Math.max(10,score));
    }
  }

  function canMove(){
    if(board.includes(0))return true;

    for(let r=0;r<4;r++){
      for(let c=0;c<4;c++){
        const i=r*4+c;

        if(c<3&&board[i]===board[i+1])return true;
        if(r<3&&board[i]===board[i+4])return true;
      }
    }

    return false;
  }

  function keyHandler(e){
    const map={
      ArrowLeft:"left",
      ArrowRight:"right",
      ArrowUp:"up",
      ArrowDown:"down"
    };

    if(map[e.key]){
      e.preventDefault();
      move(map[e.key]);
    }
  }

  document.addEventListener("keydown",keyHandler);
  cleanupGame=()=>document.removeEventListener("keydown",keyHandler);

  container.querySelectorAll("[data-dir]").forEach(b=>{
    b.addEventListener("click",()=>move(b.dataset.dir));
  });

  $("numRestart").addEventListener("click",()=>{
    board=Array(16).fill(0);
    score=0;
    finished=false;
    spawn();
    spawn();
    $("numStatus").textContent="Merge matching numbers!";
    render();
  });

  render();
}


// ==========================================
// 6. NEON SNAKE
// ==========================================

function snakeGame(){
  const canvas=document.createElement("canvas");
  canvas.width=320;
  canvas.height=320;
  canvas.className="snake-canvas";

  let snake,food,dir,nextDir,score,timer,playing=false,over=false;
  const size=16,cells=20;

  gameShell("Neon <span>Snake.</span>","Collect glowing energy. Avoid the walls and your own tail.",`
    <div class="score-line">
      <span>SCORE: <b id="snakeScore">0</b></span>
      <span>BEST: <b id="snakeBest">${Number(localStorage.getItem("qplay_snake_best")||0)}</b></span>
    </div>
    <div id="snakeCanvasWrap"></div>
    <p class="game-status" id="snakeStatus">Press START to play.</p>
    <button class="game-action" id="snakeStart">START GAME</button>
    <div class="snake-controls">
      <span></span><button data-dir="up">↑</button><span></span>
      <button data-dir="left">←</button>
      <button data-dir="down">↓</button>
      <button data-dir="right">→</button>
    </div>
  `);

  $("snakeCanvasWrap").appendChild(canvas);
  const ctx=canvas.getContext("2d");

  function placeFood(){
    do{
      food={
        x:Math.floor(Math.random()*cells),
        y:Math.floor(Math.random()*cells)
      };
    }while(snake.some(p=>p.x===food.x&&p.y===food.y));
  }

  function draw(){
    ctx.fillStyle="#090d1c";
    ctx.fillRect(0,0,320,320);
    ctx.strokeStyle="#18223a";

    for(let i=0;i<=cells;i++){
      ctx.beginPath();
      ctx.moveTo(i*size,0);
      ctx.lineTo(i*size,320);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0,i*size);
      ctx.lineTo(320,i*size);
      ctx.stroke();
    }

    ctx.fillStyle="#ff65db";
    ctx.shadowColor="#ff65db";
    ctx.shadowBlur=12;
    ctx.fillRect(food.x*size+3,food.y*size+3,10,10);

    snake.forEach((p,i)=>{
      ctx.fillStyle=i===0?"#72f5ff":"#9b65ff";
      ctx.shadowColor=ctx.fillStyle;
      ctx.shadowBlur=9;
      ctx.fillRect(p.x*size+2,p.y*size+2,12,12);
    });

    ctx.shadowBlur=0;
  }

  function setDirection(d){
    const opposite={
      up:"down",
      down:"up",
      left:"right",
      right:"left"
    };

    if(d!==opposite[dir])nextDir=d;
  }

  function tick(){
    dir=nextDir;
    const head={...snake[0]};

    if(dir==="up")head.y--;
    if(dir==="down")head.y++;
    if(dir==="left")head.x--;
    if(dir==="right")head.x++;

    if(
      head.x<0||
      head.x>=cells||
      head.y<0||
      head.y>=cells||
      snake.some(p=>p.x===head.x&&p.y===head.y)
    ){
      endGame();
      return;
    }

    snake.unshift(head);

    if(head.x===food.x&&head.y===food.y){
      score+=10;
      $("snakeScore").textContent=score;
      placeFood();
      playSound(650);
    }else{
      snake.pop();
    }

    draw();
  }

  function start(){
    clearInterval(timer);

    snake=[
      {x:10,y:10},
      {x:9,y:10},
      {x:8,y:10}
    ];

    dir="right";
    nextDir="right";
    score=0;
    over=false;
    playing=true;

    $("snakeScore").textContent="0";
    $("snakeStatus").textContent="Game in progress!";
    $("snakeStart").textContent="RESTART";

    placeFood();
    draw();

    timer=setInterval(tick,135);
  }

  function endGame(){
    clearInterval(timer);
    playing=false;
    over=true;

    $("snakeStatus").textContent="Game over! Final score: "+score;

    const best=Math.max(
      score,
      Number(localStorage.getItem("qplay_snake_best")||0)
    );

    localStorage.setItem("qplay_snake_best",best);
    $("snakeBest").textContent=best;

    if(score>0)addScore("Neon Snake",score);

    playSound(160,.3);
  }

  function keyHandler(e){
    const map={
      ArrowUp:"up",
      ArrowDown:"down",
      ArrowLeft:"left",
      ArrowRight:"right"
    };

    if(map[e.key]&&playing){
      e.preventDefault();
      setDirection(map[e.key]);
    }
  }

  document.addEventListener("keydown",keyHandler);

  cleanupGame=()=>{
    clearInterval(timer);
    document.removeEventListener("keydown",keyHandler);
  };

  $("snakeStart").addEventListener("click",start);

  container.querySelectorAll("[data-dir]").forEach(b=>{
    b.addEventListener("click",()=>{
      if(playing)setDirection(b.dataset.dir);
    });
  });

  snake=[
    {x:10,y:10},
    {x:9,y:10},
    {x:8,y:10}
  ];

  dir="right";
  nextDir="right";
  score=0;

  placeFood();
  draw();
}


// ==========================================
// 7. SPACE INVADERS
// ==========================================

function spaceGame(){
  gameShell("Space <span>Invaders.</span>","Gerakkan pesawat dan tembak target neon.",`
    <div class="score-line">
      <span>SCORE: <b id="spScore">0</b></span>
      <span>TIME: <b id="spTime">30</b>s</span>
    </div>
    <canvas id="spCanvas" width="360" height="270" style="display:block;width:min(100%,360px);margin:15px auto;background:#080d20;border:1px solid #6555ff;border-radius:12px"></canvas>
    <p class="game-status" id="spStatus">Tekan START untuk bermain.</p>
    <div>
      <button class="game-action alt" id="spLeft">◀</button>
      <button class="game-action" id="spShoot">✦ SHOOT</button>
      <button class="game-action alt" id="spRight">▶</button>
    </div>
    <button class="game-action" id="spStart">START GAME</button>
  `);

  const canvas=$("spCanvas");
  const ctx=canvas.getContext("2d");

  let player=180,bullets=[],targets=[],score=0,time=30;
  let running=false,timer=null,raf=null,lastSpawn=0;

  function draw(){
    if(!running)return;

    ctx.clearRect(0,0,360,270);

    for(let i=0;i<35;i++){
      ctx.fillStyle="#8270b8";
      ctx.fillRect((i*79)%360,(i*43)%270,2,2);
    }

    ctx.fillStyle="#58e5ff";
    ctx.beginPath();
    ctx.moveTo(player,238);
    ctx.lineTo(player-13,263);
    ctx.lineTo(player+13,263);
    ctx.closePath();
    ctx.fill();

    bullets.forEach(b=>{
      b.y-=7;
      ctx.fillStyle="#c084fc";
      ctx.fillRect(b.x-2,b.y,4,12);
    });

    targets.forEach(t=>{
      t.y+=t.speed;
      ctx.fillStyle="#f472d0";
      ctx.beginPath();
      ctx.arc(t.x,t.y,10,0,Math.PI*2);
      ctx.fill();
    });

    bullets=bullets.filter(b=>b.y>-10);

    targets=targets.filter(t=>{
      const hit=bullets.some(
        b=>Math.abs(b.x-t.x)<14&&Math.abs(b.y-t.y)<15
      );

      if(hit){
        score+=10;
        $("spScore").textContent=score;
        playSound(650,.05);
        return false;
      }

      return t.y<280;
    });

    if(performance.now()-lastSpawn>650){
      targets.push({
        x:15+Math.random()*330,
        y:-12,
        speed:1+Math.random()*1.3
      });

      lastSpawn=performance.now();
    }

    raf=requestAnimationFrame(draw);
  }

  function move(d){
    if(running){
      player=Math.max(14,Math.min(346,player+d));
    }
  }

  function shoot(){
    if(running){
      bullets.push({x:player,y:235});
    }
  }

  function finish(){
    if(!running)return;

    running=false;
    clearInterval(timer);
    cancelAnimationFrame(raf);

    $("spStatus").textContent="Selesai! Skor: "+score+" XP";
    $("spStart").textContent="PLAY AGAIN";

    addScore("Space Invaders",score);
  }

  function start(){
    clearInterval(timer);
    cancelAnimationFrame(raf);

    player=180;
    bullets=[];
    targets=[];
    score=0;
    time=30;
    running=true;
    lastSpawn=0;

    $("spScore").textContent="0";
    $("spTime").textContent="30";
    $("spStatus").textContent="Arahkan pesawat dan kumpulkan poin!";
    $("spStart").textContent="RESTART";

    draw();

    timer=setInterval(()=>{
      time--;
      $("spTime").textContent=time;

      if(time<=0)finish();
    },1000);
  }

  const key=e=>{
    if(!running)return;

    if(["ArrowLeft","ArrowRight"," "].includes(e.key)){
      e.preventDefault();
    }

    if(e.key==="ArrowLeft")move(-20);
    if(e.key==="ArrowRight")move(20);
    if(e.key===" ")shoot();
  };

  $("spLeft").onclick=()=>move(-20);
  $("spRight").onclick=()=>move(20);
  $("spShoot").onclick=shoot;
  $("spStart").onclick=start;

  document.addEventListener("keydown",key);

  cleanupGame=()=>{
    running=false;
    clearInterval(timer);
    cancelAnimationFrame(raf);
    document.removeEventListener("keydown",key);
  };
}


// ==========================================
// 8. COLOR SEQUENCE
// ==========================================

function colorGame(){
  gameShell("Color <span>Sequence.</span>","Ingat urutan warna, lalu ulangi dengan benar.",`
    <h3 id="colorRound">ROUND 1 / 5</h3>
    <p class="game-status" id="colorStatus">Tekan START untuk mulai.</p>

    <div class="color-board">
      <button class="color-pad" data-c="0" aria-label="Ungu"></button>
      <button class="color-pad" data-c="1" aria-label="Biru"></button>
      <button class="color-pad" data-c="2" aria-label="Pink"></button>
      <button class="color-pad" data-c="3" aria-label="Hijau"></button>
    </div>

    <button class="game-action" id="colorStart">START GAME</button>
  `);

  const pads=[...container.querySelectorAll(".color-pad")];

  let seq=[],pos=0,round=1,active=false,showing=false,timers=[];

  function later(fn,ms){
    timers.push(setTimeout(fn,ms));
  }

  function light(i){
    pads[i].classList.add("lit");
    playSound(320+i*130,.12);
    later(()=>pads[i].classList.remove("lit"),320);
  }

  function show(){
    showing=true;
    pos=0;

    $("colorStatus").textContent="Perhatikan urutan warna...";

    seq.forEach((v,i)=>{
      later(()=>light(v),600*(i+1));
    });

    later(()=>{
      showing=false;
      $("colorStatus").textContent="Giliran kamu!";
    },600*(seq.length+1));
  }

  function next(){
    seq.push(Math.floor(Math.random()*4));
    $("colorRound").textContent=`ROUND ${round} / 5`;
    show();
  }

  function choose(i){
    if(!active||showing)return;

    light(i);

    if(seq[pos]!==i){
      active=false;
      $("colorStatus").textContent="Urutan belum tepat. Coba lagi!";
      $("colorStart").textContent="PLAY AGAIN";
      return;
    }

    pos++;

    if(pos===seq.length){
      if(round===5){
        active=false;
        $("colorStatus").textContent="Hebat! Semua ronde selesai. +100 XP";
        addScore("Color Sequence",100);
        $("colorStart").textContent="PLAY AGAIN";
      }else{
        round++;
        later(next,650);
      }
    }
  }

  function start(){
    timers.forEach(clearTimeout);
    timers=[];
    seq=[];
    pos=0;
    round=1;
    active=true;
    next();
  }

  pads.forEach(p=>{
    p.addEventListener("click",()=>choose(Number(p.dataset.c)));
  });

  $("colorStart").onclick=start;

  cleanupGame=()=>{
    active=false;
    timers.forEach(clearTimeout);
  };
}


// ==========================================
// 9. BLOCK DROP
// ==========================================

function blocksGame(){
  gameShell("Block <span>Drop.</span>","Geser balok dan lengkapi baris. Gunakan tombol panah.",`
    <div class="score-line">
      SCORE: <b id="bdScore">0</b>
    </div>

    <canvas id="bdCanvas" width="240" height="288" style="display:block;width:min(100%,240px);margin:12px auto;background:#080d20;border:1px solid #6555ff;border-radius:10px"></canvas>

    <p class="game-status" id="bdStatus">Tekan START untuk bermain.</p>

    <div>
      <button class="game-action alt" id="bdLeft">◀</button>
      <button class="game-action alt" id="bdRotate">ROTATE</button>
      <button class="game-action alt" id="bdRight">▶</button>
      <button class="game-action alt" id="bdDown">▼</button>
    </div>

    <button class="game-action" id="bdStart">START GAME</button>
  `);

  const ctx=$("bdCanvas").getContext("2d");
  const cols=10,rows=12,cell=24;

  const shapes=[
    [[1,1,1,1]],
    [[1,1],[1,1]],
    [[1,0],[1,1]],
    [[0,1,0],[1,1,1]],
    [[1,1,0],[0,1,1]]
  ];

  let grid=[],piece=null,score=0,running=false,timer=null;

  function fresh(){
    return {
      x:3,
      y:0,
      s:shapes[Math.floor(Math.random()*shapes.length)].map(r=>r.slice())
    };
  }

  function collide(x,y,s){
    return s.some((r,dy)=>
      r.some((v,dx)=>
        v&&(
          x+dx<0||
          x+dx>=cols||
          y+dy>=rows||
          (y+dy>=0&&grid[y+dy][x+dx])
        )
      )
    );
  }

  function render(){
    ctx.clearRect(0,0,240,288);

    for(let y=0;y<rows;y++){
      for(let x=0;x<cols;x++){
        ctx.strokeStyle="#26304b";
        ctx.strokeRect(x*cell,y*cell,cell,cell);

        if(grid[y][x]){
          ctx.fillStyle="#8b5cf6";
          ctx.fillRect(x*cell+2,y*cell+2,20,20);
        }
      }
    }

    if(piece){
      piece.s.forEach((r,dy)=>{
        r.forEach((v,dx)=>{
          if(v){
            ctx.fillStyle="#52e3ff";
            ctx.fillRect(
              (piece.x+dx)*cell+2,
              (piece.y+dy)*cell+2,
              20,
              20
            );
          }
        });
      });
    }
  }

  function finish(){
    if(!running)return;

    running=false;
    clearInterval(timer);

    $("bdStatus").textContent="Game over! Skor: "+score;
    $("bdStart").textContent="PLAY AGAIN";

    addScore("Block Drop",score);
  }

  function lock(){
    piece.s.forEach((r,dy)=>{
      r.forEach((v,dx)=>{
        if(v&&piece.y+dy>=0){
          grid[piece.y+dy][piece.x+dx]=1;
        }
      });
    });

    let cleared=0;

    grid=grid.filter(r=>{
      if(r.every(Boolean)){
        cleared++;
        return false;
      }
      return true;
    });

    while(grid.length<rows){
      grid.unshift(Array(cols).fill(0));
    }

    score+=cleared*100;
    $("bdScore").textContent=score;

    piece=fresh();

    if(collide(piece.x,piece.y,piece.s)){
      finish();
    }
  }

  function drop(){
    if(!running)return;

    if(!collide(piece.x,piece.y+1,piece.s)){
      piece.y++;
    }else{
      lock();
    }

    render();
  }

  function move(d){
    if(running&&!collide(piece.x+d,piece.y,piece.s)){
      piece.x+=d;
      render();
    }
  }

  function rotate(){
    if(!running)return;

    const r=piece.s[0].map((_,i)=>
      piece.s.map(row=>row[i]).reverse()
    );

    if(!collide(piece.x,piece.y,r)){
      piece.s=r;
      render();
    }
  }

  function start(){
    clearInterval(timer);

    grid=Array.from(
      {length:rows},
      ()=>Array(cols).fill(0)
    );

    score=0;
    running=true;
    piece=fresh();

    $("bdScore").textContent=0;
    $("bdStatus").textContent="Susun balok sebanyak mungkin!";
    $("bdStart").textContent="RESTART";

    render();

    timer=setInterval(drop,550);
  }

  const key=e=>{
    if(!running)return;

    if(["ArrowLeft","ArrowRight","ArrowDown","ArrowUp"," "].includes(e.key)){
      e.preventDefault();
    }

    if(e.key==="ArrowLeft")move(-1);
    if(e.key==="ArrowRight")move(1);
    if(e.key==="ArrowUp")rotate();
    if(e.key==="ArrowDown")drop();

    if(e.key===" "){
      while(!collide(piece.x,piece.y+1,piece.s)){
        piece.y++;
      }

      lock();
      render();
    }
  };

  $("bdLeft").onclick=()=>move(-1);
  $("bdRight").onclick=()=>move(1);
  $("bdRotate").onclick=rotate;
  $("bdDown").onclick=drop;
  $("bdStart").onclick=start;

  document.addEventListener("keydown",key);

  grid=Array.from(
    {length:rows},
    ()=>Array(cols).fill(0)
  );

  piece=fresh();
  render();

  cleanupGame=()=>{
    running=false;
    clearInterval(timer);
    document.removeEventListener("keydown",key);
  };
}


// ==========================================
// 10. WORD SCRAMBLE
// ==========================================

function wordScrambleGame(){
  gameShell("Word <span>Scramble.</span>","Susun huruf acak menjadi kata yang benar.",`
    <p>ROUND <b id="wsRound">1 / 5</b></p>

    <div id="wsLetters" class="scrambled-letters">QPLAY</div>

    <p class="game-status" id="wsStatus">Temukan kata yang benar!</p>

    <input
      id="wsAnswer"
      class="game-input"
      placeholder="Tulis jawaban..."
      autocomplete="off"
    >

    <div>
      <button class="game-action" id="wsSubmit">SUBMIT</button>
      <button class="game-action alt" id="wsSkip">SKIP</button>
    </div>
  `);

  const words=[
    "GALAXY","PLANET","FUTURE","NEBULA","ROCKET",
    "PURPLE","CODING","GAMING","COSMOS","PIXEL"
  ];

  let round=1,score=0,current="",used=[],locked=false,delay=null;

  function scramble(w){
    let a=w.split("");

    for(let i=a.length-1;i>0;i--){
      let j=Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }

    if(a.join("")===w)a.reverse();

    return a.join(" ");
  }

  function next(){
    if(round>5){
      finish();
      return;
    }

    const pool=words.filter(w=>!used.includes(w));

    current=pool[Math.floor(Math.random()*pool.length)];
    used.push(current);

    $("wsRound").textContent=`${round} / 5`;
    $("wsLetters").textContent=scramble(current);
    $("wsAnswer").value="";
    $("wsStatus").textContent="Temukan kata yang benar!";

    locked=false;
  }

  function answer(skip=false){
    if(locked)return;

    locked=true;

    const val=$("wsAnswer").value.trim().toUpperCase();

    if(!skip&&val===current){
      score+=20;
      $("wsStatus").textContent="Benar! +20 poin";
      playSound(700,.1);
    }else{
      $("wsStatus").textContent="Jawaban: "+current;
    }

    round++;
    delay=setTimeout(next,650);
  }

  function finish(){
    $("wsLetters").textContent="DONE!";
    $("wsStatus").textContent=`Selesai! Skor kamu: ${score}/100 XP`;

    $("wsSubmit").disabled=true;
    $("wsSkip").disabled=true;

    addScore("Word Scramble",score);
  }

  $("wsSubmit").onclick=()=>answer(false);
  $("wsSkip").onclick=()=>answer(true);

  $("wsAnswer").addEventListener("keydown",e=>{
    if(e.key==="Enter")answer(false);
  });

  next();

  cleanupGame=()=>{
    locked=true;
    clearTimeout(delay);
  };
}


// ==========================================
// 11. PIXEL SMASH
// ==========================================

function pixelSmashGame(){
  gameShell("Pixel <span>Smash.</span>","Klik target neon sebanyak mungkin sebelum waktu habis.",`
    <div class="score-line">
      <span>SCORE: <b id="pxScore">0</b></span>
      <span>TIME: <b id="pxTime">20</b>s</span>
    </div>

    <div id="pxBoard" class="smash-board">
      <button id="pxTarget" class="smash-target">✦</button>
    </div>

    <p class="game-status" id="pxStatus">Tekan START untuk bermain.</p>

    <button class="game-action" id="pxStart">START GAME</button>
  `);

  const board=$("pxBoard");
  const target=$("pxTarget");

  let score=0,time=20,running=false,timer=null,mover=null;

  function move(){
    target.style.left=
      Math.floor(Math.random()*(board.clientWidth-58))+"px";

    target.style.top=
      Math.floor(Math.random()*(board.clientHeight-58))+"px";
  }

  function finish(){
    if(!running)return;

    running=false;

    clearInterval(timer);
    clearInterval(mover);

    target.style.display="none";

    $("pxStatus").textContent="Waktu habis! Skor: "+score;
    $("pxStart").textContent="PLAY AGAIN";

    addScore("Pixel Smash",score);
  }

  function start(){
    clearInterval(timer);
    clearInterval(mover);

    score=0;
    time=20;
    running=true;

    target.style.display="grid";

    $("pxScore").textContent=0;
    $("pxTime").textContent=20;
    $("pxStatus").textContent="Kejar targetnya!";
    $("pxStart").textContent="RESTART";

    move();

    mover=setInterval(move,750);

    timer=setInterval(()=>{
      time--;
      $("pxTime").textContent=time;

      if(time<=0)finish();
    },1000);
  }

  target.onclick=()=>{
    if(!running)return;

    score+=10;
    $("pxScore").textContent=score;

    playSound(500+score,.05);
    move();
  };

  $("pxStart").onclick=start;

  cleanupGame=()=>{
    running=false;
    clearInterval(timer);
    clearInterval(mover);
  };
}


// ==========================================
// 12. MAZE RUNNER
// ==========================================

function mazeRunnerGame(){
  gameShell("Maze <span>Runner.</span>","Temukan jalan menuju pintu keluar dengan tombol arah.",`
    <p class="game-status" id="mzStatus">
      Gerakkan titik ungu menuju bendera.
    </p>

    <div id="mzBoard" class="maze-board"></div>

    <div class="maze-controls">
      <span></span>
      <button class="game-action alt" id="mzUp">▲</button>
      <span></span>

      <button class="game-action alt" id="mzLeft">◀</button>
      <button class="game-action alt" id="mzDown">▼</button>
      <button class="game-action alt" id="mzRight">▶</button>
    </div>

    <button class="game-action" id="mzRestart">RESTART</button>
  `);

  const maze=[
    ".........",
    ".###.###.",
    "...#.....",
    "#.###.##.",
    "#.......#",
    ".#####.#.",
    ".....#.#.",
    ".###.#...",
    "........."
  ];

  const board=$("mzBoard");

  let player={x:0,y:0};
  let finished=false;

  function render(){
    board.innerHTML="";

    maze.forEach((row,y)=>{
      [...row].forEach((cell,x)=>{
        const d=document.createElement("div");

        d.className="maze-cell "+(cell==="#"?"wall":"");

        if(x===8&&y===8){
          d.textContent="🏁";
        }

        if(player.x===x&&player.y===y){
          d.textContent="🟣";
          d.classList.add("player");
        }

        board.appendChild(d);
      });
    });
  }

  function move(dx,dy){
    if(finished)return;

    const x=player.x+dx;
    const y=player.y+dy;

    if(
      x<0||x>8||
      y<0||y>8||
      maze[y][x]==="#"
    ){
      return;
    }

    player={x,y};

    render();

    if(x===8&&y===8){
      finished=true;

      $("mzStatus").textContent=
        "Berhasil! Kamu menemukan pintu keluar. +100 XP";

      addScore("Maze Runner",100);
      playSound(850,.2);
    }
  }

  function restart(){
    player={x:0,y:0};
    finished=false;

    $("mzStatus").textContent=
      "Gerakkan titik ungu menuju bendera.";

    render();
  }

  const key=e=>{
    const m={
      ArrowUp:[0,-1],
      ArrowDown:[0,1],
      ArrowLeft:[-1,0],
      ArrowRight:[1,0],
      w:[0,-1],
      s:[0,1],
      a:[-1,0],
      d:[1,0]
    };

    if(m[e.key]){
      e.preventDefault();
      move(...m[e.key]);
    }
  };

  $("mzUp").onclick=()=>move(0,-1);
  $("mzDown").onclick=()=>move(0,1);
  $("mzLeft").onclick=()=>move(-1,0);
  $("mzRight").onclick=()=>move(1,0);
  $("mzRestart").onclick=restart;

  document.addEventListener("keydown",key);

  render();

  cleanupGame=()=>{
    document.removeEventListener("keydown",key);
  };
}


// ==========================================
// INITIALIZE WEBSITE
// ==========================================

updateProfile();
renderLeaderboard();
renderAchievements();
