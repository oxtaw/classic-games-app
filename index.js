const GAMES = {
  '/': 'home',
  '/spider': 'spider',
  '/freecell': 'freecell',
  '/solitaire': 'solitaire',
  '/tetris': 'tetris',
  '/snake': 'snake',
  '/2048': '2048',
  '/minesweeper': 'minesweeper'
};

function getNavHTML(currentGame) {
  const games = [
    { path: '/', name: '首页', icon: '🏠' },
    { path: '/spider', name: '蜘蛛纸牌', icon: '🕷️' },
    { path: '/freecell', name: '空当接龙', icon: '🃏' },
    { path: '/solitaire', name: '纸牌接龙', icon: '♠️' },
    { path: '/tetris', name: '俄罗斯方块', icon: '🧱' },
    { path: '/snake', name: '贪吃蛇', icon: '🐍' },
    { path: '/2048', name: '2048', icon: '🔢' },
    { path: '/minesweeper', name: '扫雷', icon: '💣' }
  ];
  
  return `<nav class="main-nav">
    <div class="nav-brand">🎮 经典游戏</div>
    <div class="nav-links">
      ${games.map(g => `<a href="${g.path}" class="${currentGame === g.path ? 'active' : ''}">${g.icon} ${g.name}</a>`).join('')}
    </div>
    <button class="nav-toggle" onclick="this.parentElement.classList.toggle('open')">☰</button>
  </nav>`;
}

const HOME_PAGE = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>经典游戏合集</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Segoe UI',sans-serif;background:linear-gradient(135deg,#0f0c29,#302b63,#24243e);min-height:100vh;color:#fff}
.main-nav{display:flex;align-items:center;justify-content:space-between;padding:15px 30px;background:rgba(0,0,0,0.3);position:sticky;top:0;z-index:100}
.nav-brand{font-size:24px;font-weight:bold}
.nav-links{display:flex;gap:10px;flex-wrap:wrap}
.nav-links a{color:#fff;text-decoration:none;padding:8px 16px;border-radius:20px;transition:all .3s;font-size:14px}
.nav-links a:hover,.nav-links a.active{background:rgba(255,255,255,0.2)}
.nav-toggle{display:none;background:none;border:none;color:#fff;font-size:24px;cursor:pointer}
.hero{text-align:center;padding:60px 20px}
.hero h1{font-size:48px;margin-bottom:15px;background:linear-gradient(90deg,#f093fb,#f5576c,#4facfe);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.hero p{font-size:20px;color:rgba(255,255,255,0.7)}
.games-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:25px;padding:40px;max-width:1200px;margin:0 auto}
.game-card{background:rgba(255,255,255,0.1);border-radius:20px;padding:30px;text-align:center;cursor:pointer;transition:all .3s;border:2px solid transparent;text-decoration:none;color:#fff}
.game-card:hover{transform:translateY(-10px);border-color:rgba(255,255,255,0.3);background:rgba(255,255,255,0.15)}
.game-card .icon{font-size:64px;margin-bottom:15px}
.game-card h3{font-size:24px;margin-bottom:10px}
.game-card p{color:rgba(255,255,255,0.6);font-size:14px}
@media(max-width:768px){.nav-links{display:none;position:absolute;top:100%;left:0;right:0;background:rgba(0,0,0,0.9);padding:20px;flex-direction:column}.nav-links a{padding:12px 20px}.nav-toggle{display:block}.main-nav{flex-wrap:wrap}.hero h1{font-size:32px}}
</style>
</head>
<body>
${getNavHTML('/')}
<div class="hero">
  <h1>🎮 经典游戏合集</h1>
  <p>重温那些年我们一起玩过的经典游戏</p>
</div>
<div class="games-grid">
  <a href="/spider" class="game-card"><div class="icon">🕷️</div><h3>蜘蛛纸牌</h3><p>经典Windows纸牌游戏，按花色排列所有牌</p></a>
  <a href="/freecell" class="game-card"><div class="icon">🃏</div><h3>空当接龙</h3><p>利用自由格移动纸牌，全部翻到回收区即胜</p></a>
  <a href="/solitaire" class="game-card"><div class="icon">♠️</div><h3>纸牌接龙</h3><p>最经典的纸牌游戏，将所有牌按顺序排列</p></a>
  <a href="/tetris" class="game-card"><div class="icon">🧱</div><h3>俄罗斯方块</h3><p>消除行得分，方块堆满即结束</p></a>
  <a href="/snake" class="game-card"><div class="icon">🐍</div><h3>贪吃蛇</h3><p>控制蛇吃食物变长，别撞到自己</p></a>
  <a href="/2048" class="game-card"><div class="icon">🔢</div><h3>2048</h3><p>滑动合并数字，挑战最高分</p></a>
  <a href="/minesweeper" class="game-card"><div class="icon">💣</div><h3>扫雷</h3><p>经典扫雷游戏，找出所有地雷</p></a>
</div>
</body>
</html>`;

// ========== 蜘蛛纸牌（重写：纯点击 + 正确序列选择） ==========
const SPIDER_GAME = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>蜘蛛纸牌</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Segoe UI',sans-serif;background:linear-gradient(135deg,#1a472a,#2d5a3f);min-height:100vh}
.main-nav{display:flex;align-items:center;justify-content:space-between;padding:15px 30px;background:rgba(0,0,0,0.3);position:sticky;top:0;z-index:100}
.nav-brand{font-size:24px;font-weight:bold;color:#fff}
.nav-links{display:flex;gap:10px;flex-wrap:wrap}
.nav-links a{color:#fff;text-decoration:none;padding:8px 16px;border-radius:20px;transition:all .3s;font-size:14px}
.nav-links a:hover,.nav-links a.active{background:rgba(255,255,255,0.2)}
.nav-toggle{display:none;background:none;border:none;color:#fff;font-size:24px;cursor:pointer}
.game-container{max-width:1400px;margin:0 auto;padding:20px}
.game-header{display:flex;justify-content:space-between;align-items:center;background:rgba(0,0,0,0.3);padding:15px 25px;border-radius:10px;margin-bottom:20px;color:#fff;flex-wrap:wrap;gap:15px}
.game-controls{display:flex;align-items:center;gap:15px;flex-wrap:wrap}
button{background:linear-gradient(180deg,#4CAF50,#45a049);color:#fff;border:none;padding:10px 20px;border-radius:5px;cursor:pointer;font-size:16px;-webkit-tap-highlight-color:transparent}
button:hover{transform:translateY(-2px)}
select{padding:8px 15px;border-radius:5px;border:none;font-size:14px}
.stats{display:flex;gap:20px;font-size:18px}
.tableau{display:flex;justify-content:space-around;gap:8px;margin-bottom:20px;min-height:480px}
.tableau-column{display:flex;flex-direction:column;align-items:center;width:95px;min-height:400px;padding:5px 0;cursor:pointer;border-radius:10px;transition:background .2s}
.tableau-column:active{background:rgba(255,255,255,0.1)}
.stock-pile{display:flex;justify-content:flex-end;padding:0 20px;margin-bottom:15px}
.stock-card{width:80px;height:120px;background:linear-gradient(135deg,#2196F3,#1976D2);border-radius:8px;border:3px solid #fff;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#fff;font-size:24px;box-shadow:2px 2px 5px rgba(0,0,0,0.3);transition:transform .2s}
.stock-card:active{transform:scale(0.95)}
.card{width:85px;height:125px;background:#fff;border-radius:8px;border:2px solid #ddd;position:relative;cursor:pointer;display:flex;flex-direction:column;justify-content:space-between;padding:5px 7px;box-shadow:2px 2px 5px rgba(0,0,0,0.25);transition:all .15s;user-select:none;-webkit-user-select:none}
.card:active{transform:scale(0.97)}
.card.selected{box-shadow:0 0 0 3px #FFD700,0 4px 12px rgba(0,0,0,0.4);transform:translateY(-3px)}
.card.face-down{background:linear-gradient(135deg,#3f51b5,#1a237e);cursor:pointer}
.card.face-down::after{content:'🂠';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:40px;opacity:0.5}
.card-corner{display:flex;flex-direction:column;align-items:center;font-weight:bold}
.card-corner.top{align-self:flex-start}
.card-corner.bottom{align-self:flex-end;transform:rotate(180deg)}
.card-corner .value{font-size:15px}
.card-corner .suit{font-size:13px}
.card-center{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:32px}
.card.hearts .card-corner,.card.hearts .card-center{color:#e74c3c}
.card.diamonds .card-corner,.card.diamonds .card-center{color:#e74c3c}
.card.clubs .card-corner,.card.clubs .card-center{color:#2c3e50}
.card.spades .card-corner,.card.spades .card-center{color:#2c3e50}
.completed-piles{display:flex;justify-content:center;gap:10px;margin-top:15px}
.completed-card{width:70px;height:100px;background:linear-gradient(135deg,#FFD700,#FFA500);border-radius:8px;border:3px solid #fff;display:flex;align-items:center;justify-content:center;font-size:22px;color:#333;box-shadow:2px 2px 5px rgba(0,0,0,0.3)}
.game-over{position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.8);display:none;justify-content:center;align-items:center;z-index:1000}
.game-over.active{display:flex}
.game-over-content{background:#fff;padding:40px;border-radius:15px;text-align:center}
.game-over h2{color:#4CAF50;margin-bottom:20px;font-size:36px}
.game-over p{font-size:20px;margin-bottom:15px;color:#333}
.game-over button{margin-top:20px;padding:15px 30px;font-size:18px}
@media(max-width:768px){.nav-links{display:none;position:absolute;top:100%;left:0;right:0;background:rgba(0,0,0,0.9);padding:20px;flex-direction:column}.nav-links a{padding:12px 20px}.nav-toggle{display:block}.main-nav{flex-wrap:wrap}.card{width:68px;height:100px}.card-corner .value{font-size:12px}.card-corner .suit{font-size:10px}.card-center{font-size:24px}.tableau-column{width:72px}}
</style>
</head>
<body>
${getNavHTML('/spider')}
<div class="game-container">
<header class="game-header"><h1>🕷️ 蜘蛛纸牌</h1><div class="game-controls"><button id="new-game-btn">新游戏</button><select id="difficulty-select"><option value="1">单色</option><option value="2">双色</option><option value="4" selected>四色</option></select><div class="stats"><span>分数: <span id="score">0</span></span><span>步数: <span id="moves">0</span></span></div></div></header>
<div class="stock-pile" id="stock-pile"></div>
<div class="tableau" id="tableau"></div>
<div class="completed-piles" id="completed-piles"></div>
<div class="game-over" id="game-over"><div class="game-over-content"><h2>🎉 恭喜通关!</h2><p>最终分数: <span id="final-score">0</span></p><p>总步数: <span id="final-moves">0</span></p><button id="play-again-btn">再来一局</button></div></div>
</div>
<script>
const V={A:0,'2':1,'3':2,'4':3,'5':4,'6':5,'7':6,'8':7,'9':8,'10':9,J:10,Q:11,K:12};
class Spider{constructor(){this.suits=['hearts','diamonds','clubs','spades'];this.values=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];this.tableau=Array.from({length:10},()=>[]);this.stock=[];this.completedPiles=[];this.selectedCol=-1;this.selectedIdx=-1;this.score=0;this.moves=0;this.difficulty=4;this.init()}
init(){document.getElementById('new-game-btn').addEventListener('click',()=>this.newGame());document.getElementById('play-again-btn').addEventListener('click',()=>{document.getElementById('game-over').classList.remove('active');this.newGame()});document.getElementById('difficulty-select').addEventListener('change',e=>{this.difficulty=parseInt(e.target.value);this.newGame()});this.newGame()}
newGame(){this.tableau=Array.from({length:10},()=>[]);this.stock=[];this.completedPiles=[];this.selectedCol=-1;this.selectedIdx=-1;this.score=0;this.moves=0;this.createDeck();this.dealCards();this.render()}
createDeck(){const d=[];const s=this.suits.slice(0,this.difficulty);for(let i=0;i<8;i++)for(const su of s)for(const v of this.values)d.push({suit:su,value:v,faceUp:false});this.shuffle(d);this.stock=d}
shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}}
dealCards(){for(let i=0;i<10;i++){const n=i<4?6:5;for(let j=0;j<n;j++){const c=this.stock.pop();if(j===n-1)c.faceUp=true;this.tableau[i].push(c)}}}
render(){this.renderTableau();this.renderStock();this.renderCompletedPiles();this.updateStats()}
renderTableau(){const el=document.getElementById('tableau');el.innerHTML='';for(let i=0;i<10;i++){const col=document.createElement('div');col.className='tableau-column';col.dataset.column=i;col.addEventListener('click',()=>this.handleColumnClick(i));this.tableau[i].forEach((card,ci)=>{const ce=document.createElement('div');ce.className='card '+card.suit+(card.faceUp?'':' face-down');ce.dataset.column=i;ce.dataset.index=ci;const isInSelectedGroup=this.selectedCol===i&&ci>=this.selectedIdx;if(isInSelectedGroup)ce.classList.add('selected');if(card.faceUp){const sym={hearts:'♥',diamonds:'♦',clubs:'♣',spades:'♠'}[card.suit];ce.innerHTML='<div class="card-corner top"><span class="value">'+card.value+'</span><span class="suit">'+sym+'</span></div><div class="card-center">'+sym+'</div><div class="card-corner bottom"><span class="value">'+card.value+'</span><span class="suit">'+sym+'</span></div>'}ce.style.marginTop=ci>0?'-75px':'0';col.appendChild(ce)});el.appendChild(col)}}
renderStock(){const el=document.getElementById('stock-pile');el.innerHTML='';if(this.stock.length>0){const sc=document.createElement('div');sc.className='stock-card';sc.textContent='🂠';sc.addEventListener('click',()=>this.dealFromStock());el.appendChild(sc)}}
renderCompletedPiles(){const el=document.getElementById('completed-piles');el.innerHTML='';this.completedPiles.forEach(()=>{const cc=document.createElement('div');cc.className='completed-card';cc.textContent='♠';el.appendChild(cc)})}
handleColumnClick(ci){const col=this.tableau[ci];if(col.length===0){if(this.selectedCol>=0){this.moveCards(ci);return}return}
const topCard=col[col.length-1];
if(!topCard.faceUp){topCard.faceUp=true;this.score+=10;this.render();return}
if(this.selectedCol>=0){if(this.selectedCol===ci){this.clearSelection();return}if(this.canPlaceOn(ci)){this.moveCards(ci);return}this.clearSelection();const idx=this.findSelectableStart(ci);if(idx>=0){this.selectedCol=ci;this.selectedIdx=idx;this.render()}return}
const idx=this.findSelectableStart(ci);if(idx>=0){this.selectedCol=ci;this.selectedIdx=idx;this.render()}}
findSelectableStart(ci){const col=this.tableau[ci];if(col.length===0||!col[col.length-1].faceUp)return -1;
let lastIdx=col.length-1;while(lastIdx>0){const above=col[lastIdx-1];const below=col[lastIdx];if(!above.faceUp||!below.faceUp)break;if(above.suit!==below.suit)break;if(V[above.value]!==V[below.value]+1)break;lastIdx--}return lastIdx}
clearSelection(){this.selectedCol=-1;this.selectedIdx=-1;this.render()}
canPlaceOn(tc){const target=this.tableau[tc];if(target.length===0)return true;const srcCard=this.tableau[this.selectedCol][this.selectedIdx];const tgtCard=target[target.length-1];if(!tgtCard.faceUp)return false;return tgtCard.suit===srcCard.suit&&V[tgtCard.value]===V[srcCard.value]+1}
moveCards(tc){const cards=this.tableau[this.selectedCol].splice(this.selectedIdx);cards.forEach(c=>this.tableau[tc].push(c));this.moves++;this.score+=cards.length;this.flipTop(this.selectedCol);this.clearSelection();this.checkSuite();this.render();this.checkWin()}
flipTop(ci){const col=this.tableau[ci];if(col.length>0&&!col[col.length-1].faceUp){col[col.length-1].faceUp=true;this.score+=10}}
checkSuite(){const VA=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];for(let i=0;i<10;i++){const col=this.tableau[i];if(col.length>=13){const l13=col.slice(-13);if(l13.every(c=>c.faceUp)&&l13.every(c=>c.suit===l13[0].suit)&&l13.every((c,idx)=>c.value===VA[12-idx])){this.tableau[i]=col.slice(0,-13);this.completedPiles.push(1);this.score+=100}}}}
dealFromStock(){if(this.stock.length===0)return;for(let i=0;i<10;i++){if(this.stock.length>0){const c=this.stock.pop();c.faceUp=true;this.tableau[i].push(c)}}this.moves++;this.clearSelection();this.render()}
updateStats(){document.getElementById('score').textContent=this.score;document.getElementById('moves').textContent=this.moves}
checkWin(){if(this.completedPiles.length===8){document.getElementById('final-score').textContent=this.score;document.getElementById('final-moves').textContent=this.moves;document.getElementById('game-over').classList.add('active')}}}
document.addEventListener('DOMContentLoaded',()=>new Spider());
</script>
</body>
</html>`;

// ========== 空当接龙 ==========
const FREECELL_GAME = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>空当接龙</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Segoe UI',sans-serif;background:linear-gradient(135deg,#006064,#00838f);min-height:100vh}
.main-nav{display:flex;align-items:center;justify-content:space-between;padding:15px 30px;background:rgba(0,0,0,0.3);position:sticky;top:0;z-index:100}
.nav-brand{font-size:24px;font-weight:bold;color:#fff}
.nav-links{display:flex;gap:10px;flex-wrap:wrap}
.nav-links a{color:#fff;text-decoration:none;padding:8px 16px;border-radius:20px;transition:all .3s;font-size:14px}
.nav-links a:hover,.nav-links a.active{background:rgba(255,255,255,0.2)}
.nav-toggle{display:none;background:none;border:none;color:#fff;font-size:24px;cursor:pointer}
.game-container{max-width:1200px;margin:0 auto;padding:20px}
.game-header{display:flex;justify-content:space-between;align-items:center;background:rgba(0,0,0,0.3);padding:15px 25px;border-radius:10px;margin-bottom:20px;color:#fff}
.game-controls{display:flex;align-items:center;gap:20px}
button{background:linear-gradient(180deg,#009688,#00796b);color:#fff;border:none;padding:10px 20px;border-radius:5px;cursor:pointer;font-size:16px}
.stats{display:flex;gap:20px;font-size:18px}
.board{display:flex;gap:20px;margin-bottom:20px;flex-wrap:wrap;justify-content:center}
.free-cells,.foundations{display:flex;gap:10px}
.tableau{display:flex;gap:12px;flex:1;justify-content:space-around;flex-wrap:wrap}
.slot{width:80px;height:110px;border:2px dashed rgba(255,255,255,0.3);border-radius:8px;display:flex;align-items:center;justify-content:center}
.card{width:80px;height:110px;background:#fff;border-radius:8px;border:2px solid #333;position:relative;cursor:pointer;display:flex;flex-direction:column;justify-content:space-between;padding:4px 6px;box-shadow:2px 2px 5px rgba(0,0,0,0.3)}
.card.selected{box-shadow:0 0 0 3px #FFD700}
.card.hearts,.card.diamonds{color:#e74c3c}
.card.clubs,.card.spades{color:#2c3e50}
.card-corner{display:flex;flex-direction:column;align-items:center;font-weight:bold;font-size:12px}
.card-corner.bottom{align-self:flex-end;transform:rotate(180deg)}
.card-center{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:28px}
.foundation-slot{width:80px;height:110px;border:2px dashed rgba(255,255,255,0.3);border-radius:8px}
.foundation-slot.filled{border:2px solid rgba(255,255,255,0.5)}
.tableau-column{display:flex;flex-direction:column;align-items:center;gap:2px}
.tableau-column .card{margin-top:-70px}
.tableau-column .card:first-child{margin-top:0}
.game-over{position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.8);display:none;justify-content:center;align-items:center;z-index:1000}
.game-over.active{display:flex}
.game-over-content{background:#fff;padding:40px;border-radius:15px;text-align:center}
.game-over h2{color:#009688;margin-bottom:20px;font-size:36px}
.game-over p{font-size:20px;margin-bottom:15px;color:#333}
.game-over button{margin-top:20px;padding:15px 30px;font-size:18px}
@media(max-width:768px){.nav-links{display:none;position:absolute;top:100%;left:0;right:0;background:rgba(0,0,0,0.9);padding:20px;flex-direction:column}.nav-links a{padding:12px 20px}.nav-toggle{display:block}.main-nav{flex-wrap:wrap}.board{flex-direction:column;align-items:center}.card{width:65px;height:90px}.slot,.foundation-slot{width:65px;height:90px}}
</style>
</head>
<body>
${getNavHTML('/freecell')}
<div class="game-container">
<header class="game-header"><h1>🃏 空当接龙</h1><div class="game-controls"><button id="new-game-btn">新游戏</button><div class="stats"><span>步数: <span id="moves">0</span></span></div></div></header>
<div class="board">
<div><div class="free-cells" id="free-cells"></div><div class="foundations" id="foundations"></div></div>
<div class="tableau" id="tableau"></div>
</div>
<div class="game-over" id="game-over"><div class="game-over-content"><h2>🎉 恭喜通关!</h2><p>总步数: <span id="final-moves">0</span></p><button id="play-again-btn">再来一局</button></div></div>
</div>
<script>
class FreeCell{constructor(){this.freeCells=[null,null,null,null];this.foundations=[[],[],[],[]];this.tableau=Array.from({length:8},()=>[]);this.selected=null;this.moves=0;this.init()}init(){document.getElementById('new-game-btn').addEventListener('click',()=>this.newGame());document.getElementById('play-again-btn').addEventListener('click',()=>{document.getElementById('game-over').classList.remove('active');this.newGame()});this.newGame()}newGame(){this.freeCells=[null,null,null,null];this.foundations=[[],[],[],[]];this.tableau=Array.from({length:8},()=>[]);this.selected=null;this.moves=0;this.updateStats();this.dealCards();this.render()}dealCards(){const deck=[];for(const s of['hearts','diamonds','clubs','spades'])for(let i=1;i<=13;i++)deck.push({suit:s,value:i,faceUp:true});for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}for(let i=0;i<52;i++)this.tableau[i%8].push(deck[i])}render(){this.renderFreeCells();this.renderFoundations();this.renderTableau();this.updateStats()}renderFreeCells(){const el=document.getElementById('free-cells');el.innerHTML='';for(let i=0;i<4;i++){const slot=document.createElement('div');slot.className='slot';if(this.freeCells[i]){const card=this.createCard(this.freeCells[i]);card.addEventListener('click',()=>this.handleFreeCellClick(i));slot.appendChild(card)}el.appendChild(slot)}}renderFoundations(){const el=document.getElementById('foundations');el.innerHTML='';const suits=['hearts','diamonds','clubs','spades'];const sym={hearts:'♥',diamonds:'♦',clubs:'♣',spades:'♠'};for(let i=0;i<4;i++){const slot=document.createElement('div');slot.className='foundation-slot'+(this.foundations[i].length>0?' filled':'');if(this.foundations[i].length>0){const card=this.createCard(this.foundations[i][this.foundations[i].length-1]);slot.appendChild(card)}else{slot.textContent=sym[suits[i]]}el.appendChild(slot)}}renderTableau(){const el=document.getElementById('tableau');el.innerHTML='';for(let i=0;i<8;i++){const col=document.createElement('div');col.className='tableau-column';col.dataset.column=i;col.addEventListener('click',e=>{if(e.target===col)this.handleColumnClick(i)});this.tableau[i].forEach((card,idx)=>{const ce=this.createCard(card);if(this.selected&&this.selected.source==='tableau'&&this.selected.col===i&&idx>=this.selected.idx)ce.classList.add('selected');ce.addEventListener('click',()=>this.handleTableauClick(i,idx));col.appendChild(ce)});el.appendChild(col)}}createCard(card){const el=document.createElement('div');const sym={hearts:'♥',diamonds:'♦',clubs:'♣',spades:'♠'}[card.suit];el.className='card '+card.suit;el.innerHTML='<div class="card-corner"><span>'+this.valName(card.value)+'</span><span>'+sym+'</span></div><div class="card-center">'+sym+'</div><div class="card-corner bottom"><span>'+this.valName(card.value)+'</span><span>'+sym+'</span></div>';return el}valName(v){return{1:'A',2:'2',3:'3',4:'4',5:'5',6:'6',7:'7',8:'8',9:'9',10:'10',11:'J',12:'Q',13:'K'}[v]}handleFreeCellClick(i){if(this.selected){if(!this.freeCells[i]&&this.selected.source==='tableau'){this.freeCells[i]=this.tableau[this.selected.col].pop();this.selected=null;this.moves++;this.render();return}this.selected=null;this.render();return}if(this.freeCells[i]){this.selected={source:'freeCell',idx:i,card:this.freeCells[i]};this.render()}}handleTableauClick(col,idx){const column=this.tableau[col];if(!this.selected){if(idx===column.length-1||this.canSelectSeq(col,idx)){this.selected={source:'tableau',col,idx};this.render()}return}if(this.selected.source==='tableau'&&this.selected.col===col){this.selected=null;this.render();return}if(this.selected.source==='freeCell'){if(this.canPlaceOn(col,null,this.selected.card)){const card=this.freeCells[this.selected.idx];this.freeCells[this.selected.idx]=null;this.tableau[col].push(card);this.selected=null;this.moves++;this.render();return}this.selected=null;this.render();return}if(this.canSelectSeq(col,idx)){this.selected={source:'tableau',col,idx};this.render();return}const card=this.tableau[this.selected.col][this.selected.idx];const tc=this.tableau[col];const topCard=tc.length>0?tc[tc.length-1]:null;if(this.canPlaceOn(col,topCard,card)){const cards=this.tableau[this.selected.col].splice(this.selected.idx);cards.forEach(c=>this.tableau[col].push(c));this.selected=null;this.moves++;this.render();return}this.selected=null;this.render()}handleColumnClick(col){if(!this.selected)return;if(this.selected.source==='freeCell'){const card=this.freeCells[this.selected.idx];if(this.tableau[col].length===0){this.freeCells[this.selected.idx]=null;this.tableau[col].push(card);this.selected=null;this.moves++;this.render()}}}canSelectSeq(col,start){const column=this.tableau[col];for(let i=start;i<column.length-1;i++){if(column[i].value<=column[i+1].value)return false;if((column[i].value+1)!==column[i+1].value)return false}return true}canPlaceOn(col,topCard,card){const column=this.tableau[col];if(column.length===0)return true;if(!topCard)return false;const isRed=card.suit==='hearts'||card.suit==='diamonds';const topRed=topCard.suit==='hearts'||topCard.suit==='diamonds';return card.value<topCard.value&&isRed!==topRed}updateStats(){document.getElementById('moves').textContent=this.moves}checkWin(){if(this.foundations.every(f=>f.length===13)){document.getElementById('final-moves').textContent=this.moves;document.getElementById('game-over').classList.add('active')}}}
document.addEventListener('DOMContentLoaded',()=>new FreeCell());
</script>
</body>
</html>`;

// ========== 纸牌接龙 ==========
const SOLITAIRE_GAME = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>纸牌接龙</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Segoe UI',sans-serif;background:linear-gradient(135deg,#1b5e20,#2e7d32);min-height:100vh}
.main-nav{display:flex;align-items:center;justify-content:space-between;padding:15px 30px;background:rgba(0,0,0,0.3);position:sticky;top:0;z-index:100}
.nav-brand{font-size:24px;font-weight:bold;color:#fff}
.nav-links{display:flex;gap:10px;flex-wrap:wrap}
.nav-links a{color:#fff;text-decoration:none;padding:8px 16px;border-radius:20px;transition:all .3s;font-size:14px}
.nav-links a:hover,.nav-links a.active{background:rgba(255,255,255,0.2)}
.nav-toggle{display:none;background:none;border:none;color:#fff;font-size:24px;cursor:pointer}
.game-container{max-width:1200px;margin:0 auto;padding:20px}
.game-header{display:flex;justify-content:space-between;align-items:center;background:rgba(0,0,0,0.3);padding:15px 25px;border-radius:10px;margin-bottom:20px;color:#fff}
.game-controls{display:flex;align-items:center;gap:20px}
button{background:linear-gradient(180deg,#4CAF50,#45a049);color:#fff;border:none;padding:10px 20px;border-radius:5px;cursor:pointer;font-size:16px}
.stats{display:flex;gap:20px;font-size:18px}
.top-area{display:flex;gap:40px;margin-bottom:30px;justify-content:space-between;flex-wrap:wrap}
.stock-waste{display:flex;gap:20px;align-items:flex-start}
.stock{width:90px;height:130px;background:linear-gradient(135deg,#1565C0,#0D47A1);border-radius:8px;border:3px solid #fff;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#fff;font-size:30px}
.stock:empty::after{content:'↻';font-size:40px;opacity:0.3}
.waste{width:90px;height:130px}
.foundations{display:flex;gap:15px}
.foundation{width:90px;height:130px;border:2px dashed rgba(255,255,255,0.3);border-radius:8px}
.tableau{display:flex;gap:15px;justify-content:space-around;flex-wrap:wrap}
.tableau-column{display:flex;flex-direction:column;align-items:center;min-width:90px}
.tableau-column .card{margin-top:-90px}
.tableau-column .card:first-child{margin-top:0}
.card{width:90px;height:130px;background:#fff;border-radius:8px;border:2px solid #333;position:relative;cursor:pointer;display:flex;flex-direction:column;justify-content:space-between;padding:5px 8px;box-shadow:2px 2px 5px rgba(0,0,0,0.3)}
.card.selected{box-shadow:0 0 0 3px #FFD700}
.card.face-down{background:linear-gradient(135deg,#3f51b5,#1a237e)}
.card.face-down::after{content:'🂠';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:40px;opacity:0.5}
.card.hearts,.card.diamonds{color:#e74c3c}
.card.clubs,.card.spades{color:#2c3e50}
.card-corner{display:flex;flex-direction:column;align-items:center;font-weight:bold}
.card-corner.bottom{align-self:flex-end;transform:rotate(180deg)}
.card-center{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:32px}
.game-over{position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.8);display:none;justify-content:center;align-items:center;z-index:1000}
.game-over.active{display:flex}
.game-over-content{background:#fff;padding:40px;border-radius:15px;text-align:center}
.game-over h2{color:#4CAF50;margin-bottom:20px;font-size:36px}
.game-over button{margin-top:20px;padding:15px 30px;font-size:18px}
@media(max-width:768px){.nav-links{display:none;position:absolute;top:100%;left:0;right:0;background:rgba(0,0,0,0.9);padding:20px;flex-direction:column}.nav-links a{padding:12px 20px}.nav-toggle{display:block}.main-nav{flex-wrap:wrap}.top-area{flex-direction:column;align-items:center}.card{width:70px;height:100px}.stock,.waste,.foundation{width:70px;height:100px}}
</style>
</head>
<body>
${getNavHTML('/solitaire')}
<div class="game-container">
<header class="game-header"><h1>♠️ 纸牌接龙</h1><div class="game-controls"><button id="new-game-btn">新游戏</button><div class="stats"><span>分数: <span id="score">0</span></span></div></div></header>
<div class="top-area"><div class="stock-waste"><div class="stock" id="stock"></div><div class="waste" id="waste"></div></div><div class="foundations" id="foundations"></div></div>
<div class="tableau" id="tableau"></div>
<div class="game-over" id="game-over"><div class="game-over-content"><h2>🎉 恭喜通关!</h2><button id="play-again-btn">再来一局</button></div></div>
</div>
<script>
class Solitaire{constructor(){this.stock=[];this.waste=[];this.foundations=[[],[],[],[]];this.tableau=Array.from({length:7},()=>[]);this.selected=null;this.score=0;this.init()}init(){document.getElementById('new-game-btn').addEventListener('click',()=>this.newGame());document.getElementById('stock').addEventListener('click',()=>this.flipFromStock());document.getElementById('play-again-btn').addEventListener('click',()=>{document.getElementById('game-over').classList.remove('active');this.newGame()});this.newGame()}newGame(){this.stock=[];this.waste=[];this.foundations=[[],[],[],[]];this.tableau=Array.from({length:7},()=>[]);this.selected=null;this.score=0;this.dealCards();this.render()}dealCards(){const deck=[];for(const s of['hearts','diamonds','clubs','spades'])for(let i=1;i<=13;i++)deck.push({suit:s,value:i,faceUp:false});for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}let idx=0;for(let i=0;i<7;i++)for(let j=i;j<7;j++){const card=deck[idx++];if(j===i)card.faceUp=true;this.tableau[j].push(card)}while(idx<52)this.stock.push(deck[idx++])}render(){this.renderStock();this.renderWaste();this.renderFoundations();this.renderTableau();document.getElementById('score').textContent=this.score}renderStock(){const el=document.getElementById('stock');el.innerHTML=this.stock.length>0?'<span style="font-size:40px">🂠</span>':''}renderWaste(){const el=document.getElementById('waste');el.innerHTML='';if(this.waste.length>0){const card=this.createCard(this.waste[this.waste.length-1],true);card.addEventListener('click',()=>this.handleWasteClick());el.appendChild(card)}}renderFoundations(){const el=document.getElementById('foundations');el.innerHTML='';const suits=['hearts','diamonds','clubs','spades'];const sym={hearts:'♥',diamonds:'♦',clubs:'♣',spades:'♠'};for(let i=0;i<4;i++){const slot=document.createElement('div');slot.className='foundation';if(this.foundations[i].length>0){const card=this.createCard(this.foundations[i][this.foundations[i].length-1],true);slot.appendChild(card)}else{slot.textContent=sym[suits[i]];slot.style.color='rgba(255,255,255,0.3)';slot.style.fontSize='40px';slot.style.display='flex';slot.style.alignItems='center';slot.style.justifyContent='center'}el.appendChild(slot)}}renderTableau(){const el=document.getElementById('tableau');el.innerHTML='';for(let i=0;i<7;i++){const col=document.createElement('div');col.className='tableau-column';col.dataset.column=i;col.addEventListener('click',e=>{if(e.target===col)this.handleTableauClick(i,this.tableau[i].length-1)});this.tableau[i].forEach((card,idx)=>{const ce=this.createCard(card,card.faceUp);if(this.selected&&this.selected.source==='tableau'&&this.selected.col===i&&idx>=this.selected.idx)ce.classList.add('selected');ce.addEventListener('click',()=>this.handleTableauClick(i,idx));col.appendChild(ce)});el.appendChild(col)}}createCard(card,faceUp){const el=document.createElement('div');const sym={hearts:'♥',diamonds:'♦',clubs:'♣',spades:'♠'}[card.suit];el.className='card '+card.suit+(faceUp?'':' face-down');if(faceUp){el.innerHTML='<div class="card-corner"><span>'+this.valName(card.value)+'</span><span>'+sym+'</span></div><div class="card-center">'+sym+'</div><div class="card-corner bottom"><span>'+this.valName(card.value)+'</span><span>'+sym+'</span></div>'}return el}valName(v){return{1:'A',2:'2',3:'3',4:'4',5:'5',6:'6',7:'7',8:'8',9:'9',10:'10',11:'J',12:'Q',13:'K'}[v]}flipFromStock(){if(this.stock.length===0){this.waste.reverse().forEach(c=>c.faceUp=false);this.stock=this.waste;this.waste=[];this.render();return}const card=this.stock.pop();card.faceUp=true;this.waste.push(card);this.render()}handleWasteClick(){if(this.selected){this.selected=null;this.render();return}if(this.waste.length>0)this.selected={source:'waste',card:this.waste[this.waste.length-1]};this.render()}handleTableauClick(col,idx){const column=this.tableau[col];if(idx<0||!column[idx].faceUp)return;if(!this.selected){if(this.canSelectSeq(col,idx)){this.selected={source:'tableau',col,idx};this.render()}return}if(this.selected.source==='tableau'&&this.selected.col===col){this.selected=null;this.render();return}if(this.selected.source==='waste'){const card=this.waste[this.waste.length-1];const topCard=column.length>0?column[column.length-1]:null;if(this.canPlaceOn(topCard,card)){this.waste.pop();this.tableau[col].push(card);this.selected=null;this.score++;this.render();return}this.selected=null;this.render();return}const card=this.tableau[this.selected.col][this.selected.idx];if(this.canSelectSeq(col,idx)){this.selected={source:'tableau',col,idx};this.render();return}const topCard=column.length>0?column[column.length-1]:null;if(this.canPlaceOn(topCard,card)){const cards=this.tableau[this.selected.col].splice(this.selected.idx);cards.forEach(c=>this.tableau[col].push(c));this.selected=null;this.score++;this.render();return}this.selected=null;this.render()}canSelectSeq(col,start){const column=this.tableau[col];for(let i=start;i<column.length-1;i++){if(!column[i].faceUp||!column[i+1].faceUp)return false;const isRed=column[i].suit==='hearts'||column[i].suit==='diamonds';const nextRed=column[i+1].suit==='hearts'||column[i+1].suit==='diamonds';if(isRed===nextRed||column[i].value!==column[i+1].value+1)return false}return true}canPlaceOn(topCard,card){if(!topCard)return card.value===13;const isRed=card.suit==='hearts'||card.suit==='diamonds';const topRed=topCard.suit==='hearts'||topCard.suit==='diamonds';return card.value<topCard.value&&isRed!==topRed}checkWin(){if(this.foundations.every(f=>f.length===13))document.getElementById('game-over').classList.add('active')}}
document.addEventListener('DOMContentLoaded',()=>new Solitaire());
</script>
</body>
</html>`;

// ========== 俄罗斯方块 ==========
const TETRIS_GAME = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>俄罗斯方块</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Segoe UI',sans-serif;background:linear-gradient(135deg,#1a1a2e,#16213e);min-height:100vh;display:flex;flex-direction:column;align-items:center;color:#fff}
.main-nav{width:100%;display:flex;align-items:center;justify-content:space-between;padding:15px 30px;background:rgba(0,0,0,0.3)}
.nav-brand{font-size:24px;font-weight:bold}
.nav-links{display:flex;gap:10px;flex-wrap:wrap}
.nav-links a{color:#fff;text-decoration:none;padding:8px 16px;border-radius:20px;transition:all .3s;font-size:14px}
.nav-links a:hover,.nav-links a.active{background:rgba(255,255,255,0.2)}
.nav-toggle{display:none;background:none;border:none;color:#fff;font-size:24px;cursor:pointer}
.game-wrapper{display:flex;gap:30px;margin-top:30px;align-items:flex-start}
.board-container{position:relative}
#board{border:3px solid #fff;background:#000}
#overlay{position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.8);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:10}
#overlay h2{font-size:36px;margin-bottom:20px;color:#e74c3c}
#overlay p{font-size:20px;margin-bottom:10px}
#overlay button{margin-top:15px;padding:12px 30px;font-size:18px;background:#4CAF50;color:#fff;border:none;border-radius:8px;cursor:pointer}
.side-panel{display:flex;flex-direction:column;gap:20px}
.info-box{background:rgba(255,255,255,0.1);padding:20px;border-radius:10px;min-width:150px}
.info-box h3{margin-bottom:10px;font-size:16px;color:rgba(255,255,255,0.7)}
#next{background:#000;border-radius:5px;min-height:80px}
.controls{display:grid;grid-template-columns:repeat(3,60px);gap:8px;margin-top:10px}
.controls button{width:60px;height:60px;font-size:24px;background:rgba(255,255,255,0.2);border:none;border-radius:12px;color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.controls button:active{background:rgba(255,255,255,0.4);transform:scale(0.95)}
@media(max-width:768px){.game-wrapper{flex-direction:column;align-items:center}.nav-links{display:none;position:absolute;top:100%;left:0;right:0;background:rgba(0,0,0,0.9);padding:20px;flex-direction:column}.nav-links a{padding:12px 20px}.nav-toggle{display:block}#board{width:250px;height:500px}}
</style>
</head>
<body>
${getNavHTML('/tetris')}
<h1 style="margin-top:20px">🧱 俄罗斯方块</h1>
<div class="game-wrapper">
<div class="board-container"><canvas id="board" width="300" height="600"></canvas><div id="overlay"><h2 id="game-title">开始游戏</h2><p>分数: <span id="score">0</span></p><button id="start-btn">开始</button></div></div>
<div class="side-panel"><div class="info-box"><h3>下一个</h3><canvas id="next" width="120" height="120"></canvas></div><div class="info-box"><h3>操作</h3><div class="controls"><div></div><button onclick="game.rotate()">↻</button><div></div><button onclick="game.left()">←</button><button onclick="game.drop()">↓</button><button onclick="game.right()">→</button></div><p style="margin-top:10px;font-size:12px">← → 移动 ↑ 旋转 空格 下落</p></div></div>
</div>
<script>
const COLS=10,ROWS=20,SIZE=30;const SHAPES=[[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]],[[1,1,0],[0,1,1]],[[0,1,1],[1,1,0]]];const COLORS=['#00f0f0','#f0f000','#a000f0','#f00000','#0000f0','#00f000','#f0a000'];
class Tetris{constructor(){this.board=Array.from({length:ROWS},()=>Array(COLS).fill(0));this.ctx=document.getElementById('board').getContext('2d');this.nextCtx=document.getElementById('next').getContext('2d');this.score=0;this.gameOver=false;this.running=false;this.shape=null;this.x=0;this.y=0;this.next=null;document.addEventListener('keydown',e=>this.handleKey(e));document.getElementById('start-btn').addEventListener('click',()=>this.start());const bc=document.getElementById('board');let tx,ty;bc.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY});bc.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)<20&&Math.abs(dy)<20)return;if(Math.abs(dx)>Math.abs(dy)){dx>0?this.right():this.left()}else{dy>0?this.down():this.rotate()}})}start(){this.board=Array.from({length:ROWS},()=>Array(COLS).fill(0));this.score=0;this.gameOver=false;this.running=true;document.getElementById('overlay').style.display='none';this.next=this.randomShape();this.newPiece();this.loop()}randomShape(){const i=Math.floor(Math.random()*SHAPES.length);return{shape:SHAPES[i],color:COLORS[i]}}newPiece(){this.shape=this.next;this.next=this.randomShape();this.x=Math.floor((COLS-this.shape.shape[0].length)/2);this.y=0;this.drawNext();if(!this.valid(this.shape.shape,this.x,this.y)){this.gameOver=true;this.running=false;document.getElementById('overlay').style.display='flex';document.getElementById('game-title').textContent='游戏结束'}}valid(shape,px,py){for(let r=0;r<shape.length;r++)for(let c=0;c<shape[r].length;c++){if(shape[r][c]){const nx=px+c,ny=py+r;if(nx<0||nx>=COLS||ny>=ROWS)return false;if(ny>=0&&this.board[ny][nx])return false}}return true}loop(){if(!this.running)return;this.down();setTimeout(()=>this.loop(),500)}draw(){this.ctx.fillStyle='#000';this.ctx.fillRect(0,0,COLS*SIZE,ROWS*SIZE);for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(this.board[r][c]){this.ctx.fillStyle=this.board[r][c];this.ctx.fillRect(c*SIZE,r*SIZE,SIZE-1,SIZE-1)}if(this.shape){this.ctx.fillStyle=this.shape.color;this.shape.shape.forEach((row,r)=>row.forEach((v,c)=>{if(v)this.ctx.fillRect((this.x+c)*SIZE,(this.y+r)*SIZE,SIZE-1,SIZE-1)}))}document.getElementById('score').textContent=this.score}drawNext(){this.nextCtx.fillStyle='#000';this.nextCtx.fillRect(0,0,120,120);this.nextCtx.fillStyle=this.next.color;this.next.shape.forEach((row,r)=>row.forEach((v,c)=>{if(v)this.nextCtx.fillRect(20+c*25,20+r*25,23,23)}))}down(){if(!this.valid(this.shape.shape,this.x,this.y+1)){this.lock();this.newPiece();this.draw();return}this.y++;this.draw()}lock(){this.shape.shape.forEach((row,r)=>row.forEach((v,c)=>{if(v&&this.y+r>=0)this.board[this.y+r][this.x+c]=this.shape.color}));this.clearLines()}clearLines(){let cleared=0;for(let r=ROWS-1;r>=0;r--){if(this.board[r].every(v=>v)){this.board.splice(r,1);this.board.unshift(Array(COLS).fill(0));cleared++;r++}}if(cleared){this.score+=[0,100,300,500,800][cleared];this.draw()}}left(){if(this.valid(this.shape.shape,this.x-1,this.y))this.x--;this.draw()}right(){if(this.valid(this.shape.shape,this.x+1,this.y))this.x++;this.draw()}rotate(){const rotated=this.shape.shape[0].map((_,i)=>this.shape.shape.map(row=>row[i]).reverse());if(this.valid(rotated,this.x,this.y))this.shape.shape=rotated;this.draw()}drop(){while(this.valid(this.shape.shape,this.x,this.y+1))this.y++;this.lock();this.newPiece();this.draw()}handleKey(e){if(!this.running)return;switch(e.key){case'ArrowLeft':this.left();break;case'ArrowRight':this.right();break;case'ArrowDown':this.down();break;case'ArrowUp':this.rotate();break;case' ':this.drop();break}}}
const game=new Tetris();
</script>
</body>
</html>`;

// ========== 贪吃蛇 ==========
const SNAKE_GAME = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>贪吃蛇</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Segoe UI',sans-serif;background:linear-gradient(135deg,#0d0d0d,#1a1a2e);min-height:100vh;display:flex;flex-direction:column;align-items:center;color:#fff}
.main-nav{width:100%;display:flex;align-items:center;justify-content:space-between;padding:15px 30px;background:rgba(0,0,0,0.3)}
.nav-brand{font-size:24px;font-weight:bold}
.nav-links{display:flex;gap:10px;flex-wrap:wrap}
.nav-links a{color:#fff;text-decoration:none;padding:8px 16px;border-radius:20px;transition:all .3s;font-size:14px}
.nav-links a:hover,.nav-links a.active{background:rgba(255,255,255,0.2)}
.nav-toggle{display:none;background:none;border:none;color:#fff;font-size:24px;cursor:pointer}
.game-wrapper{margin-top:30px;text-align:center}
#board{border:3px solid #fff;background:#111;border-radius:5px}
.controls{display:grid;grid-template-columns:repeat(3,60px);gap:8px;margin-top:20px;justify-content:center}
.controls button{width:60px;height:60px;font-size:24px;background:rgba(255,255,255,0.2);border:none;border-radius:12px;color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.controls button:active{background:rgba(255,255,255,0.4);transform:scale(0.95)}
#score{font-size:24px;margin:15px 0}
#overlay{position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.8);display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:5px}
#overlay h2{color:#f39c12;margin-bottom:15px}
@media(max-width:768px){.nav-links{display:none;position:absolute;top:100%;left:0;right:0;background:rgba(0,0,0,0.9);padding:20px;flex-direction:column}.nav-links a{padding:12px 20px}.nav-toggle{display:block}#board{width:300px;height:300px}}
</style>
</head>
<body>
${getNavHTML('/snake')}
<h1 style="margin-top:20px">🐍 贪吃蛇</h1>
<div class="game-wrapper">
<p id="score">分数: 0</p>
<div style="position:relative;display:inline-block"><canvas id="board" width="400" height="400"></canvas><div id="overlay"><h2>🐍 贪吃蛇</h2><p>滑动屏幕或用按钮控制</p><button onclick="snake.start()" style="margin-top:15px;padding:12px 30px;font-size:18px;background:#4CAF50;color:#fff;border:none;border-radius:8px;cursor:pointer">开始</button></div></div>
<div class="controls"><div></div><button onclick="snake.setDir(0,-1)">↑</button><div></div><button onclick="snake.setDir(-1,0)">←</button><button onclick="snake.setDir(0,1)">↓</button><button onclick="snake.setDir(1,0)">→</button></div>
</div>
<script>
const SIZE=20,COLS=20,ROWS=20;class Snake{constructor(){this.canvas=document.getElementById('board');this.ctx=this.canvas.getContext('2d');this.reset();document.addEventListener('keydown',e=>{switch(e.key){case'ArrowUp':this.setDir(0,-1);break;case'ArrowDown':this.setDir(0,1);break;case'ArrowLeft':this.setDir(-1,0);break;case'ArrowRight':this.setDir(1,0);break}});let tx,ty;this.canvas.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY});this.canvas.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)<20&&Math.abs(dy)<20)return;if(Math.abs(dx)>Math.abs(dy)){dx>0?this.setDir(1,0):this.setDir(-1,0)}else{dy>0?this.setDir(0,1):this.setDir(0,-1)}})}reset(){this.snake=[{x:10,y:10}];this.dir={x:1,y:0};this.food=this.spawnFood();this.score=0;this.running=false;this.over=false}spawnFood(){let pos;do{pos={x:Math.floor(Math.random()*COLS),y:Math.floor(Math.random()*ROWS)}}while(this.snake.some(s=>s.x===pos.x&&s.y===pos.y));return pos}start(){this.reset();this.running=true;document.getElementById('overlay').style.display='none';this.loop()}setDir(x,y){if(this.dir.x===-x&&this.dir.y===-y)return;this.dir={x,y}}loop(){if(!this.running)return;this.update();this.draw();if(this.over){document.getElementById('overlay').style.display='flex';document.getElementById('overlay').innerHTML='<h2>游戏结束</h2><p>分数: '+this.score+'</p><button onclick="snake.start()" style="margin-top:15px;padding:12px 30px;font-size:18px;background:#4CAF50;color:#fff;border:none;border-radius:8px;cursor:pointer">再来一局</button>';return}setTimeout(()=>this.loop(),150)}update(){const head={x:this.snake[0].x+this.dir.x,y:this.snake[0].y+this.dir.y};if(head.x<0||head.x>=COLS||head.y<0||head.y>=ROWS){this.over=true;return}if(this.snake.some(s=>s.x===head.x&&s.y===head.y)){this.over=true;return}this.snake.unshift(head);if(head.x===this.food.x&&head.y===this.food.y){this.score+=10;this.food=this.spawnFood()}else this.snake.pop();document.getElementById('score').textContent='分数: '+this.score}draw(){this.ctx.fillStyle='#111';this.ctx.fillRect(0,0,this.canvas.width,this.canvas.height);this.ctx.fillStyle='#e74c3c';this.ctx.fillRect(this.food.x*SIZE,this.food.y*SIZE,SIZE-2,SIZE-2);this.snake.forEach((s,i)=>{this.ctx.fillStyle=i===0?'#2ecc71':'#27ae60';this.ctx.fillRect(s.x*SIZE,s.y*SIZE,SIZE-2,SIZE-2)})}}
const snake=new Snake();
</script>
</body>
</html>`;

// ========== 2048 ==========
const GAME_2048 = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>2048</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Segoe UI',sans-serif;background:linear-gradient(135deg,#faf8ef,#f9f6f2);min-height:100vh;display:flex;flex-direction:column;align-items:center}
.main-nav{width:100%;display:flex;align-items:center;justify-content:space-between;padding:15px 30px;background:rgba(0,0,0,0.3)}
.nav-brand{font-size:24px;font-weight:bold;color:#fff}
.nav-links{display:flex;gap:10px;flex-wrap:wrap}
.nav-links a{color:#fff;text-decoration:none;padding:8px 16px;border-radius:20px;transition:all .3s;font-size:14px}
.nav-links a:hover,.nav-links a.active{background:rgba(255,255,255,0.2)}
.nav-toggle{display:none;background:none;border:none;color:#fff;font-size:24px;cursor:pointer}
.game-wrapper{margin-top:30px;text-align:center}
.header{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px}
h1{font-size:64px;color:#776e65}
.scores{display:flex;gap:15px}
.score-box{background:#bbada0;color:#fff;padding:10px 25px;border-radius:6px;text-align:center}
.score-box small{font-size:12px;display:block}
.score-box span{font-size:24px;font-weight:bold}
button{background:#8f7a66;color:#fff;border:none;padding:10px 20px;border-radius:6px;cursor:pointer;font-size:16px}
#board{background:#bbada0;border-radius:6px;padding:12px;display:inline-grid;grid-template-columns:repeat(4,80px);grid-template-rows:repeat(4,80px);gap:12px;touch-action:none}
.cell{background:rgba(238,228,218,0.35);border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:bold;color:#776e65}
.cell[data-v="2"]{background:#eee4da;color:#776e65}
.cell[data-v="4"]{background:#ede0c8;color:#776e65}
.cell[data-v="8"]{background:#f2b179;color:#fff}
.cell[data-v="16"]{background:#f59563;color:#fff}
.cell[data-v="32"]{background:#f67c5f;color:#fff}
.cell[data-v="64"]{background:#f65e3b;color:#fff}
.cell[data-v="128"]{background:#edcf72;color:#fff;font-size:28px}
.cell[data-v="256"]{background:#edcc61;color:#fff;font-size:28px}
.cell[data-v="512"]{background:#edc850;color:#fff;font-size:28px}
.cell[data-v="1024"]{background:#edc53f;color:#fff;font-size:22px}
.cell[data-v="2048"]{background:#edc22e;color:#fff;font-size:22px}
#message{margin-top:20px;font-size:24px;color:#776e65}
.controls{display:grid;grid-template-columns:repeat(3,60px);gap:8px;margin-top:20px;justify-content:center}
.controls button{width:60px;height:60px;font-size:24px;background:#bbada0;border-radius:12px;-webkit-tap-highlight-color:transparent;touch-action:manipulation;border:none;color:#fff;cursor:pointer}
.controls button:active{transform:scale(0.95)}
@media(max-width:768px){.nav-links{display:none;position:absolute;top:100%;left:0;right:0;background:rgba(0,0,0,0.9);padding:20px;flex-direction:column}.nav-links a{padding:12px 20px}.nav-toggle{display:block}#board{grid-template-columns:repeat(4,70px);grid-template-rows:repeat(4,70px)}.cell{font-size:24px}}
</style>
</head>
<body>
${getNavHTML('/2048')}
<div class="game-wrapper">
<div class="header"><h1>2048</h1><div class="scores"><div class="score-box"><small>分数</small><span id="score">0</span></div><div class="score-box"><small>最高分</small><span id="best">0</span></div></div></div>
<button onclick="g2048.newGame()" style="margin-bottom:15px">新游戏</button>
<div id="board"></div>
<p id="message"></p>
<div class="controls"><div></div><button onclick="g2048.move(0,-1)">↑</button><div></div><button onclick="g2048.move(-1,0)">←</button><button onclick="g2048.move(0,1)">↓</button><button onclick="g2048.move(1,0)">→</button></div>
</div>
<script>
class Game2048{constructor(){this.board=[];this.score=0;this.best=0;this.over=false;this.won=false;document.addEventListener('keydown',e=>{if(this.over)return;switch(e.key){case'ArrowUp':this.move(0,-1);break;case'ArrowDown':this.move(0,1);break;case'ArrowLeft':this.move(-1,0);break;case'ArrowRight':this.move(1,0);break}});let sx,sy;document.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY});document.addEventListener('touchend',e=>{if(this.over)return;const dx=e.changedTouches[0].clientX-sx;const dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>Math.abs(dy)){this.move(dx>0?1:-1,0)}else{this.move(0,dy>0?1:-1)}});this.newGame()}newGame(){this.board=Array.from({length:4},()=>Array(4).fill(0));this.score=0;this.over=false;this.won=false;this.addRandom();this.addRandom();this.render();document.getElementById('message').textContent=''}addRandom(){const empty=[];for(let r=0;r<4;r++)for(let c=0;c<4;c++)if(!this.board[r][c])empty.push({r,c});if(empty.length===0)return;const{r,c}=empty[Math.floor(Math.random()*empty.length)];this.board[r][c]=Math.random()<0.9?2:4}render(){const el=document.getElementById('board');el.innerHTML='';for(let r=0;r<4;r++)for(let c=0;c<4;c++){const cell=document.createElement('div');cell.className='cell';cell.dataset.v=this.board[r][c];cell.textContent=this.board[r][c]||'';el.appendChild(cell)}document.getElementById('score').textContent=this.score;document.getElementById('best').textContent=this.best}move(dx,dy){if(this.over)return;let moved=false;const process=(r,c)=>{let nr=r+dy,nc=c+dx;while(nr>=0&&nr<4&&nc>=0&&nc<4){if(this.board[nr][nc]===0){this.board[nr][nc]=this.board[r][c];this.board[r][c]=0;nr+=dy;nc+=dx;moved=true}else if(this.board[nr][nc]===this.board[r][c]&&!this.merged){this.board[nr][nc]*=2;this.board[r][c]=0;this.score+=this.board[nr][nc];this.merged=true;if(this.board[nr][nc]===2048)this.won=true;moved=true;break}else break}};this.merged=false;if(dx===1||dy===1){for(let r=3;r>=0;r--)for(let c=3;c>=0;c--)if(this.board[r][c])process(r,c)}else{for(let r=0;r<4;r++)for(let c=0;c<4;c++)if(this.board[r][c])process(r,c)}if(moved){this.addRandom();if(this.score>this.best)this.best=this.score;this.render();if(this.won){document.getElementById('message').textContent='🎉 你赢了！达到 2048！';this.over=true}else if(!this.canMove()){document.getElementById('message').textContent='😅 游戏结束！';this.over=true}}}canMove(){for(let r=0;r<4;r++)for(let c=0;c<4;c++){if(!this.board[r][c])return true;if(c<3&&this.board[r][c]===this.board[r][c+1])return true;if(r<3&&this.board[r][c]===this.board[r+1][c])return true}return false}}
const g2048=new Game2048();
</script>
</body>
</html>`;

// ========== 扫雷 ==========
const MINESWEEPER_GAME = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>扫雷</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Segoe UI',sans-serif;background:linear-gradient(135deg,#2c3e50,#34495e);min-height:100vh;display:flex;flex-direction:column;align-items:center;color:#fff}
.main-nav{width:100%;display:flex;align-items:center;justify-content:space-between;padding:15px 30px;background:rgba(0,0,0,0.3)}
.nav-brand{font-size:24px;font-weight:bold}
.nav-links{display:flex;gap:10px;flex-wrap:wrap}
.nav-links a{color:#fff;text-decoration:none;padding:8px 16px;border-radius:20px;transition:all .3s;font-size:14px}
.nav-links a:hover,.nav-links a.active{background:rgba(255,255,255,0.2)}
.nav-toggle{display:none;background:none;border:none;color:#fff;font-size:24px;cursor:pointer}
.game-wrapper{margin-top:30px;text-align:center}
.header{display:flex;gap:20px;align-items:center;margin-bottom:20px;justify-content:center;flex-wrap:wrap}
.info{background:rgba(0,0,0,0.3);padding:10px 20px;border-radius:8px;font-size:20px;min-width:80px}
select{padding:8px 15px;border-radius:5px;border:none;font-size:14px}
button{background:#4CAF50;color:#fff;border:none;padding:10px 20px;border-radius:5px;cursor:pointer;font-size:16px}
#board{display:inline-grid;gap:2px;background:#555;padding:5px;border-radius:5px;margin-top:10px}
.cell{width:35px;height:35px;background:#bbb;border:none;font-size:16px;font-weight:bold;cursor:pointer;border-radius:3px;display:flex;align-items:center;justify-content:center}
.cell:active{background:#999}
.cell.revealed{background:#ddd;cursor:default}
.cell[data-n="1"]{color:#0000ff}
.cell[data-n="2"]{color:#008000}
.cell[data-n="3"]{color:#ff0000}
.cell[data-n="4"]{color:#000080}
.cell[data-n="5"]{color:#800000}
.cell[data-n="6"]{color:#008080}
.cell[data-n="7"]{color:#000}
.cell[data-n="8"]{color:#808080}
.cell.mine{background:#e74c3c}
.cell.flagged::after{content:'🚩'}
#message{margin-top:20px;font-size:24px}
@media(max-width:768px){.nav-links{display:none;position:absolute;top:100%;left:0;right:0;background:rgba(0,0,0,0.9);padding:20px;flex-direction:column}.nav-links a{padding:12px 20px}.nav-toggle{display:block}.cell{width:30px;height:30px;font-size:14px}}
</style>
</head>
<body>
${getNavHTML('/minesweeper')}
<div class="game-wrapper">
<h1>💣 扫雷</h1>
<div class="header">
<select id="diff" onchange="ms.newGame()">
<option value="easy">简单 (9×9, 10雷)</option>
<option value="medium">中等 (16×16, 40雷)</option>
<option value="hard">困难 (30×16, 99雷)</option>
</select>
<button onclick="ms.newGame()">新游戏</button>
<div class="info">💣 <span id="mines">10</span></div>
<div class="info">⏱️ <span id="time">0</span></div>
</div>
<div id="board"></div>
<p id="message"></p>
</div>
<script>
class Minesweeper{constructor(){this.newGame();setInterval(()=>{if(this.running)this.time++},1000)}newGame(){const diff=document.getElementById('diff').value;const cfg={easy:{rows:9,cols:9,mine:10},medium:{rows:16,cols:16,mine:40},hard:{rows:16,cols:30,mine:99}}[diff];this.rows=cfg.rows;this.cols=cfg.cols;this.mineCount=cfg.mine;this.board=[];this.revealed=[];this.flagged=[];this.over=false;this.won=false;this.running=false;this.time=0;this.firstClick=true;for(let r=0;r<this.rows;r++){this.board[r]=Array(this.cols).fill(0);this.revealed[r]=Array(this.cols).fill(false);this.flagged[r]=Array(this.cols).fill(false)}this.placeMines();this.render();document.getElementById('mines').textContent=this.mineCount;document.getElementById('time').textContent='0';document.getElementById('message').textContent=''}placeMines(){let placed=0;while(placed<this.mineCount){const r=Math.floor(Math.random()*this.rows);const c=Math.floor(Math.random()*this.cols);if(this.board[r][c]!==-1){this.board[r][c]=-1;placed++}}for(let r=0;r<this.rows;r++)for(let c=0;c<this.cols;c++){if(this.board[r][c]===-1)continue;let count=0;for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){const nr=r+dr,nc=c+dc;if(nr>=0&&nr<this.rows&&nc>=0&&nc<this.cols&&this.board[nr][nc]===-1)count++}this.board[r][c]=count}}render(){const el=document.getElementById('board');el.innerHTML='';el.style.gridTemplateColumns='repeat('+this.cols+',35px)';for(let r=0;r<this.rows;r++)for(let c=0;c<this.cols;c++){const cell=document.createElement('button');cell.className='cell';cell.dataset.r=r;cell.dataset.c=c;if(this.revealed[r][c]){cell.classList.add('revealed');if(this.board[r][c]===-1){cell.classList.add('mine');cell.textContent='💣'}else if(this.board[r][c]>0){cell.textContent=this.board[r][c];cell.dataset.n=this.board[r][c]}}else if(this.flagged[r][c]){cell.classList.add('flagged')}cell.addEventListener('click',()=>this.reveal(r,c));cell.addEventListener('contextmenu',e=>{e.preventDefault();this.toggleFlag(r,c)});let lt;cell.addEventListener('touchstart',()=>{lt=setTimeout(()=>{this.toggleFlag(r,c);lt=null},500)});cell.addEventListener('touchend',()=>{if(lt)clearTimeout(lt)});cell.addEventListener('touchmove',()=>{if(lt)clearTimeout(lt)});el.appendChild(cell)}}reveal(r,c){if(this.over||this.revealed[r][c]||this.flagged[r][c])return;if(this.firstClick){this.firstClick=false;this.running=true}this.revealed[r][c]=true;if(this.board[r][c]===-1){this.over=true;this.running=false;this.revealAll();document.getElementById('message').textContent='💥 游戏结束！';return}if(this.board[r][c]===0){for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){const nr=r+dr,nc=c+dc;if(nr>=0&&nr<this.rows&&nc>=0&&nc<this.cols)this.reveal(nr,nc)}}this.render();this.checkWin()}toggleFlag(r,c){if(this.over||this.revealed[r][c])return;this.flagged[r][c]=!this.flagged[r][c];const flags=this.flagged.flat().filter(f=>f).length;document.getElementById('mines').textContent=this.mineCount-flags;this.render()}revealAll(){for(let r=0;r<this.rows;r++)for(let c=0;c<this.cols;c++)this.revealed[r][c]=true;this.render()}checkWin(){let unrevealed=0;for(let r=0;r<this.rows;r++)for(let c=0;c<this.cols;c++)if(!this.revealed[r][c])unrevealed++;if(unrevealed===this.mineCount){this.over=true;this.won=true;this.running=false;document.getElementById('message').textContent='🎉 恭喜通关！用时 '+this.time+' 秒'}}}
const ms=new Minesweeper();
</script>
</body>
</html>`;

addEventListener('fetch', e => {
    const url = new URL(e.request.url);
    const path = url.pathname;
    
    let html;
    let title = '经典游戏合集';
    
    switch(path) {
        case '/': html = HOME_PAGE; title = '经典游戏合集'; break;
        case '/spider': html = SPIDER_GAME; title = '蜘蛛纸牌'; break;
        case '/freecell': html = FREECELL_GAME; title = '空当接龙'; break;
        case '/solitaire': html = SOLITAIRE_GAME; title = '纸牌接龙'; break;
        case '/tetris': html = TETRIS_GAME; title = '俄罗斯方块'; break;
        case '/snake': html = SNAKE_GAME; title = '贪吃蛇'; break;
        case '/2048': html = GAME_2048; title = '2048'; break;
        case '/minesweeper': html = MINESWEEPER_GAME; title = '扫雷'; break;
        default: html = HOME_PAGE; title = '经典游戏合集';
    }
    
    e.respondWith(new Response(html, {
        headers: { 'Content-Type': 'text/html;charset=UTF-8' }
    }));
});
