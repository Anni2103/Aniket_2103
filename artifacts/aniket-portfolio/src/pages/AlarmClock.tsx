import { useState, useEffect, useRef } from "react";
import { PageLayout } from "@/components/PageLayout";
import { AlarmClock, Plus, Trash2, Bell, BellOff, Volume2 } from "lucide-react";

interface Alarm {
  id: number;
  time: string;
  label: string;
  active: boolean;
  triggered: boolean;
}

export default function AlarmClockPage() {
  const [now, setNow] = useState(new Date());
  const [alarms, setAlarms] = useState<Alarm[]>([
    { id: 1, time: "07:00", label: "Morning Alarm", active: true, triggered: false },
    { id: 2, time: "08:30", label: "Class Time", active: true, triggered: false },
  ]);
  const [newTime, setNewTime] = useState("");
  const [newLabel, setNewLabel] = useState("");
  const [ringing, setRinging] = useState<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const beep = (start: boolean) => {
    if (start) {
      try {
        const ctx = new AudioContext();
        audioCtxRef.current = ctx;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = 880;
        gain.gain.value = 0.3;
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start();
        oscillatorRef.current = osc;
      } catch {}
    } else {
      try { oscillatorRef.current?.stop(); audioCtxRef.current?.close(); } catch {}
      oscillatorRef.current = null; audioCtxRef.current = null;
    }
  };

  useEffect(() => {
    const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    setAlarms(prev => prev.map(a => {
      if (a.active && !a.triggered && a.time === currentTime && now.getSeconds() === 0) {
        setRinging(a.id); beep(true);
        return { ...a, triggered: true };
      }
      return a;
    }));
  }, [now]);

  const dismiss = () => { setRinging(null); beep(false); };

  const addAlarm = () => {
    if (!newTime) return;
    setAlarms(prev => [...prev, { id: Date.now(), time: newTime, label: newLabel || "Alarm", active: true, triggered: false }]);
    setNewTime(""); setNewLabel("");
  };

  const toggle = (id: number) => setAlarms(prev => prev.map(a => a.id === id ? { ...a, active: !a.active, triggered: false } : a));
  const remove = (id: number) => { if (ringing === id) dismiss(); setAlarms(prev => prev.filter(a => a.id !== id)); };

  const hours = now.getHours() % 12;
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const hDeg = (hours + minutes / 60) * 30;
  const mDeg = (minutes + seconds / 60) * 6;
  const sDeg = seconds * 6;

  return (
    <PageLayout title="Alarm Clock" subtitle="Set and manage alarms with visual clock display">
      {ringing !== null && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center backdrop-blur-sm">
          <div className="glass-card rounded-2xl p-8 text-center max-w-sm mx-4 animate-bounce">
            <Bell size={48} className="text-yellow-400 mx-auto mb-3 animate-pulse" />
            <h2 className="text-xl font-bold text-foreground mb-1">Alarm Ringing!</h2>
            <p className="text-muted-foreground mb-4">{alarms.find(a => a.id === ringing)?.label}</p>
            <button onClick={dismiss} className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold">Dismiss</button>
          </div>
        </div>
      )}

      <div className="max-w-2xl mx-auto grid md:grid-cols-2 gap-6">
        {/* Analog Clock */}
        <div className="glass-card rounded-2xl p-6 text-center">
          <div className="relative w-48 h-48 mx-auto mb-4">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <circle cx="100" cy="100" r="95" fill="rgba(0,0,0,0.3)" stroke="rgba(139,92,246,0.3)" strokeWidth="3" />
              {Array.from({ length: 12 }).map((_, i) => {
                const a = (i * 30 - 90) * Math.PI / 180;
                return <text key={i} x={100 + 80 * Math.cos(a)} y={100 + 80 * Math.sin(a)} textAnchor="middle" dominantBaseline="central" fill="rgba(200,200,220,0.7)" fontSize="12" fontWeight="bold">{i === 0 ? 12 : i}</text>;
              })}
              {/* Hour ticks */}
              {Array.from({ length: 60 }).map((_, i) => {
                const a = (i * 6 - 90) * Math.PI / 180;
                const len = i % 5 === 0 ? 10 : 5;
                return <line key={i} x1={100 + (88 - len) * Math.cos(a)} y1={100 + (88 - len) * Math.sin(a)} x2={100 + 88 * Math.cos(a)} y2={100 + 88 * Math.sin(a)} stroke="rgba(139,92,246,0.3)" strokeWidth={i % 5 === 0 ? 2 : 1} />;
              })}
              {/* Hour hand */}
              <line x1="100" y1="100" x2={100 + 55 * Math.cos((hDeg - 90) * Math.PI / 180)} y2={100 + 55 * Math.sin((hDeg - 90) * Math.PI / 180)} stroke="#a855f7" strokeWidth="5" strokeLinecap="round" />
              {/* Minute hand */}
              <line x1="100" y1="100" x2={100 + 72 * Math.cos((mDeg - 90) * Math.PI / 180)} y2={100 + 72 * Math.sin((mDeg - 90) * Math.PI / 180)} stroke="#c084fc" strokeWidth="3" strokeLinecap="round" />
              {/* Second hand */}
              <line x1="100" y1="100" x2={100 + 78 * Math.cos((sDeg - 90) * Math.PI / 180)} y2={100 + 78 * Math.sin((sDeg - 90) * Math.PI / 180)} stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />
              <circle cx="100" cy="100" r="4" fill="#7c3aed" />
            </svg>
          </div>
          <div className="text-4xl font-mono font-bold text-foreground">
            {String(now.getHours()).padStart(2, "0")}:{String(now.getMinutes()).padStart(2, "0")}:{String(now.getSeconds()).padStart(2, "0")}
          </div>
          <div className="text-sm text-muted-foreground mt-1">
            {now.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </div>
        </div>

        {/* Alarms Panel */}
        <div className="glass-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <AlarmClock size={18} className="text-violet-400" />
            <span className="font-semibold text-sm">My Alarms</span>
          </div>

          <div className="space-y-2 mb-2">
            <input type="time" value={newTime} onChange={e => setNewTime(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-foreground focus:outline-none focus:border-violet-500/50" />
            <input type="text" value={newLabel} onChange={e => setNewLabel(e.target.value)} placeholder="Label (optional)"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-violet-500/50" />
            <button onClick={addAlarm} className="w-full py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium flex items-center justify-center gap-2">
              <Plus size={16} /> Add Alarm
            </button>
          </div>

          <div className="space-y-2 max-h-52 overflow-y-auto">
            {alarms.map(alarm => (
              <div key={alarm.id} className={`flex items-center justify-between p-3 rounded-xl border transition-all ${alarm.active ? "border-violet-500/20 bg-violet-500/5" : "border-white/5 opacity-50"}`}>
                <div className="flex items-center gap-3">
                  <button onClick={() => toggle(alarm.id)} className={`w-8 h-8 rounded-lg flex items-center justify-center ${alarm.active ? "bg-violet-600/30 text-violet-300" : "bg-white/5 text-muted-foreground"}`}>
                    {alarm.active ? <Bell size={14} /> : <BellOff size={14} />}
                  </button>
                  <div>
                    <div className="font-mono text-sm font-bold text-foreground">{alarm.time}</div>
                    <div className="text-xs text-muted-foreground">{alarm.label}</div>
                  </div>
                </div>
                <button onClick={() => remove(alarm.id)} className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10"><Trash2 size={14} /></button>
              </div>
            ))}
          </div>

          <div className="text-xs text-muted-foreground/70 flex items-center gap-1.5 pt-1">
            <Volume2 size={12} /> Alarms ring at exact minute (requires tab to be active)
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
