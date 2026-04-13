import { useState, useEffect, useRef } from "react";
import { PageLayout } from "@/components/PageLayout";
import { Play, Pause, RotateCcw, Flag, Timer } from "lucide-react";

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => setTime(t => t + 10), 10);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running]);

  const format = (ms: number) => {
    const m = Math.floor(ms / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    const cs = Math.floor((ms % 1000) / 10);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
  };

  const reset = () => { setRunning(false); setTime(0); setLaps([]); };
  const lap = () => { if (running) setLaps(l => [time, ...l]); };

  return (
    <PageLayout title="Stopwatch" subtitle="Precision time tracker with lap recording">
      <div className="max-w-md mx-auto">
        <div className="glass-card rounded-2xl p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center mx-auto mb-6">
            <Timer size={32} className="text-blue-400" />
          </div>

          {/* Timer display */}
          <div className="relative w-52 h-52 mx-auto mb-6">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(139,92,246,0.1)" strokeWidth="6" />
              <circle cx="50" cy="50" r="45" fill="none" stroke="url(#grad)" strokeWidth="6"
                strokeDasharray="283"
                strokeDashoffset={283 - (283 * ((time % 60000) / 60000))}
                strokeLinecap="round" style={{ transition: "stroke-dashoffset 0.05s linear" }} />
              <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-mono font-bold text-foreground">{format(time)}</span>
              <span className="text-xs text-muted-foreground mt-1">mm:ss.cs</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mb-6">
            <button onClick={reset} className="w-12 h-12 rounded-xl glass-btn flex items-center justify-center text-muted-foreground">
              <RotateCcw size={18} />
            </button>
            <button onClick={() => setRunning(r => !r)}
              className={`w-16 h-16 rounded-2xl flex items-center justify-center font-bold transition-all shadow-lg ${running ? "bg-red-600 hover:bg-red-500 shadow-red-900/30" : "bg-green-600 hover:bg-green-500 shadow-green-900/30"} text-white`}>
              {running ? <Pause size={24} /> : <Play size={24} />}
            </button>
            <button onClick={lap} className="w-12 h-12 rounded-xl glass-btn flex items-center justify-center text-cyan-400" disabled={!running}>
              <Flag size={18} />
            </button>
          </div>

          {laps.length > 0 && (
            <div className="text-left space-y-2 max-h-48 overflow-y-auto">
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Laps</div>
              {laps.map((lap, i) => (
                <div key={i} className="glass rounded-lg px-4 py-2 flex justify-between text-sm">
                  <span className="text-muted-foreground">Lap {laps.length - i}</span>
                  <span className="font-mono text-foreground">{format(lap)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
