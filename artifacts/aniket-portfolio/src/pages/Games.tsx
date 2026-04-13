import { useState, useEffect, useCallback } from "react";
import { PageLayout } from "@/components/PageLayout";
import { Gamepad2, RotateCcw, Trophy } from "lucide-react";

// ─── Snake Game ────────────────────────────────────────────────
const GRID = 20;
const CELL = 18;
type Pos = { x: number; y: number };
type Dir = "UP" | "DOWN" | "LEFT" | "RIGHT";

function SnakeGame() {
  const [snake, setSnake] = useState<Pos[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Pos>({ x: 5, y: 5 });
  const [dir, setDir] = useState<Dir>("RIGHT");
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [dead, setDead] = useState(false);

  const randomFood = (s: Pos[]): Pos => {
    let f: Pos;
    do { f = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) }; }
    while (s.some(p => p.x === f.x && p.y === f.y));
    return f;
  };

  const reset = () => { setSnake([{ x: 10, y: 10 }]); setDir("RIGHT"); setFood({ x: 5, y: 5 }); setScore(0); setDead(false); setRunning(false); };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const map: Record<string, Dir> = { ArrowUp: "UP", ArrowDown: "DOWN", ArrowLeft: "LEFT", ArrowRight: "RIGHT" };
      if (map[e.key]) { e.preventDefault(); setDir(d => ({ UP: "DOWN", DOWN: "UP", LEFT: "RIGHT", RIGHT: "LEFT" }[d] !== map[e.key] ? map[e.key] : d)); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (!running || dead) return;
    const id = setInterval(() => {
      setSnake(prev => {
        const head = { ...prev[0] };
        if (dir === "UP") head.y -= 1;
        if (dir === "DOWN") head.y += 1;
        if (dir === "LEFT") head.x -= 1;
        if (dir === "RIGHT") head.x += 1;
        if (head.x < 0 || head.x >= GRID || head.y < 0 || head.y >= GRID || prev.some(p => p.x === head.x && p.y === head.y)) {
          setDead(true); setRunning(false); return prev;
        }
        const ate = head.x === food.x && head.y === food.y;
        const next = [head, ...prev.slice(0, ate ? undefined : -1)];
        if (ate) { setScore(s => s + 10); setFood(randomFood(next)); }
        return next;
      });
    }, 120);
    return () => clearInterval(id);
  }, [running, dir, food, dead]);

  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Gamepad2 size={18} className="text-green-400" />
          <span className="font-semibold text-sm">Snake Game</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">Score: <span className="text-green-400 font-bold">{score}</span></span>
          <button onClick={reset} className="glass-btn p-1.5 rounded-lg text-muted-foreground"><RotateCcw size={14} /></button>
        </div>
      </div>

      <div className="relative mx-auto rounded-xl overflow-hidden bg-black/40 border border-white/10"
        style={{ width: GRID * CELL, height: GRID * CELL }}>
        {/* Grid */}
        {Array.from({ length: GRID }).map((_, y) => Array.from({ length: GRID }).map((_, x) => (
          <div key={`${x}-${y}`} className="absolute border-white/[0.02] border"
            style={{ left: x * CELL, top: y * CELL, width: CELL, height: CELL }} />
        )))}
        {/* Snake */}
        {snake.map((p, i) => (
          <div key={i} className="absolute rounded-sm transition-none"
            style={{ left: p.x * CELL + 1, top: p.y * CELL + 1, width: CELL - 2, height: CELL - 2, background: i === 0 ? "#7c3aed" : "#a855f7", boxShadow: i === 0 ? "0 0 8px rgba(124,58,237,0.8)" : undefined }} />
        ))}
        {/* Food */}
        <div className="absolute rounded-full animate-pulse"
          style={{ left: food.x * CELL + 2, top: food.y * CELL + 2, width: CELL - 4, height: CELL - 4, background: "#22c55e", boxShadow: "0 0 8px rgba(34,197,94,0.8)" }} />
        {/* Overlay */}
        {(!running || dead) && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center rounded-xl">
            <div className="text-center">
              {dead && <div className="text-red-400 font-bold mb-2">Game Over! Score: {score}</div>}
              {!dead && <div className="text-foreground mb-2 text-sm">Use Arrow Keys to play</div>}
              <button onClick={() => { if (dead) reset(); setRunning(true); }}
                className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-500 text-white text-sm font-medium">
                {dead ? "Play Again" : "Start Game"}
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="flex justify-center gap-2 mt-3">
        {[["↑", "UP"], ["↓", "DOWN"], ["←", "LEFT"], ["→", "RIGHT"]].map(([arrow, d]) => (
          <button key={d} onClick={() => setDir(d as Dir)} className="glass-btn w-9 h-9 rounded-lg text-sm font-bold flex items-center justify-center text-muted-foreground hover:text-foreground">{arrow}</button>
        ))}
      </div>
    </div>
  );
}

// ─── Memory Match Game ─────────────────────────────────────────
const EMOJIS = ["🎯", "🚀", "💎", "🌟", "🎭", "🔥", "⚡", "🎪"];

function MemoryGame() {
  const makeCards = () => {
    const cards = [...EMOJIS, ...EMOJIS].map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }));
    return cards.sort(() => Math.random() - 0.5);
  };

  const [cards, setCards] = useState(makeCards);
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);
  const [locked, setLocked] = useState(false);

  const flip = (id: number) => {
    if (locked || selected.includes(id) || cards[id].matched || cards[id].flipped) return;
    const newCards = cards.map(c => c.id === id ? { ...c, flipped: true } : c);
    const newSel = [...selected, id];
    setCards(newCards);
    setSelected(newSel);

    if (newSel.length === 2) {
      setMoves(m => m + 1);
      setLocked(true);
      const [a, b] = newSel;
      if (newCards[a].emoji === newCards[b].emoji) {
        const matched = newCards.map(c => newSel.includes(c.id) ? { ...c, matched: true } : c);
        setCards(matched);
        setSelected([]);
        setLocked(false);
        if (matched.every(c => c.matched)) setWon(true);
      } else {
        setTimeout(() => {
          setCards(newCards.map(c => newSel.includes(c.id) ? { ...c, flipped: false } : c));
          setSelected([]);
          setLocked(false);
        }, 800);
      }
    }
  };

  const reset = () => { setCards(makeCards()); setSelected([]); setMoves(0); setWon(false); setLocked(false); };

  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Trophy size={18} className="text-yellow-400" />
          <span className="font-semibold text-sm">Memory Match</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">Moves: <span className="text-yellow-400 font-bold">{moves}</span></span>
          <button onClick={reset} className="glass-btn p-1.5 rounded-lg text-muted-foreground"><RotateCcw size={14} /></button>
        </div>
      </div>

      {won && (
        <div className="text-center py-3 mb-3 glass rounded-xl">
          <div className="text-yellow-400 font-bold text-lg">You Won! 🎉</div>
          <div className="text-sm text-muted-foreground">Completed in {moves} moves</div>
          <button onClick={reset} className="mt-2 px-4 py-1.5 rounded-lg bg-yellow-600 hover:bg-yellow-500 text-white text-sm font-medium">Play Again</button>
        </div>
      )}

      <div className="grid grid-cols-4 gap-2">
        {cards.map(card => (
          <button key={card.id} onClick={() => flip(card.id)}
            className={`aspect-square rounded-xl text-2xl font-bold flex items-center justify-center transition-all duration-300 ${card.flipped || card.matched ? "bg-violet-600/30 border border-violet-500/40 scale-[1.02]" : "bg-white/5 border border-white/10 hover:bg-white/10"} ${card.matched ? "opacity-50" : ""}`}>
            {card.flipped || card.matched ? card.emoji : "?"}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Games() {
  const [activeGame, setActiveGame] = useState<"snake" | "memory">("snake");
  return (
    <PageLayout title="Games" subtitle="Play fun browser games built with React">
      <div className="flex gap-2 justify-center mb-6">
        {[["snake", "Snake Game", "🐍"], ["memory", "Memory Match", "🃏"]].map(([id, label, emoji]) => (
          <button key={id} onClick={() => setActiveGame(id as "snake" | "memory")}
            className={`px-5 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${activeGame === id ? "bg-violet-600 text-white shadow-lg shadow-violet-900/30" : "glass-btn text-muted-foreground"}`}>
            {emoji} {label}
          </button>
        ))}
      </div>
      <div className="max-w-lg mx-auto">
        {activeGame === "snake" ? <SnakeGame /> : <MemoryGame />}
      </div>
    </PageLayout>
  );
}
