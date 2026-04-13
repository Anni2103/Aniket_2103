import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { AlignJustify, CheckCircle2, XCircle, Search } from "lucide-react";

const examples = ["racecar", "level", "madam", "hello", "world", "kayak", "civic", "radar"];

export default function Palindrome() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<boolean | null>(null);

  const check = (val?: string) => {
    const str = (val ?? input).toLowerCase().replace(/[^a-z0-9]/g, "");
    if (!str) return;
    const rev = str.split("").reverse().join("");
    setResult(str === rev);
    if (val) setInput(val);
  };

  return (
    <PageLayout title="Palindrome Checker" subtitle="Check if a string reads the same forwards and backwards">
      <div className="max-w-lg mx-auto space-y-6">
        <div className="glass-card rounded-2xl p-6">
          <div className="w-12 h-12 rounded-2xl bg-cyan-600/20 border border-cyan-500/30 flex items-center justify-center mb-4">
            <AlignJustify size={24} className="text-cyan-400" />
          </div>

          <label className="text-sm font-medium text-muted-foreground mb-2 block">Enter a word or phrase</label>
          <div className="flex gap-2">
            <input type="text" value={input} onChange={e => { setInput(e.target.value); setResult(null); }}
              onKeyDown={e => e.key === "Enter" && check()}
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-violet-500/50 transition"
              placeholder="e.g. racecar, madam..." />
            <button onClick={() => check()} className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-all flex items-center gap-1.5">
              <Search size={15} /> Check
            </button>
          </div>

          {result !== null && (
            <div className={`mt-4 rounded-xl p-4 flex items-center gap-3 ${result ? "bg-green-500/10 border border-green-500/30" : "bg-red-500/10 border border-red-500/30"}`}>
              {result ? <CheckCircle2 size={24} className="text-green-400 flex-shrink-0" /> : <XCircle size={24} className="text-red-400 flex-shrink-0" />}
              <div>
                <div className={`font-semibold text-sm ${result ? "text-green-400" : "text-red-400"}`}>
                  {result ? "It's a Palindrome!" : "Not a Palindrome"}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  "{input}" {result ? "reads the same forwards and backwards" : "does not read the same in reverse"}
                </div>
              </div>
            </div>
          )}

          {result !== null && (
            <div className="mt-4 glass rounded-xl p-4">
              <div className="text-xs text-muted-foreground mb-2">Visualization</div>
              <div className="flex gap-1 flex-wrap">
                {input.toLowerCase().replace(/[^a-z0-9]/g, "").split("").map((ch, i, arr) => (
                  <div key={i} className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${ch === arr[arr.length - 1 - i] ? "bg-green-500/20 text-green-300 border border-green-500/30" : "bg-red-500/20 text-red-300 border border-red-500/30"}`}>
                    {ch}
                  </div>
                ))}
              </div>
              <div className="text-[10px] text-muted-foreground mt-2">← Reverse →</div>
              <div className="flex gap-1 flex-wrap mt-1">
                {input.toLowerCase().replace(/[^a-z0-9]/g, "").split("").reverse().map((ch, i) => (
                  <div key={i} className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold bg-white/5 text-muted-foreground">{ch}</div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="glass-card rounded-2xl p-5">
          <div className="text-sm font-semibold text-muted-foreground mb-3">Try Examples</div>
          <div className="flex flex-wrap gap-2">
            {examples.map(ex => (
              <button key={ex} onClick={() => check(ex)}
                className="glass-btn px-3 py-1.5 rounded-lg text-sm text-violet-300 hover:text-violet-200 transition-all">
                {ex}
              </button>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
