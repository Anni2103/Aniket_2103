import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { Star, CheckCircle2, XCircle, Search } from "lucide-react";

const knownArmstrong = [1, 2, 3, 4, 5, 6, 7, 8, 9, 153, 370, 371, 407, 1634, 8208, 9474];

export default function Armstrong() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<{ isArmstrong: boolean; steps: string } | null>(null);

  const check = () => {
    const n = parseInt(input);
    if (isNaN(n) || n < 0) return;
    const digits = String(n).split("");
    const power = digits.length;
    const sum = digits.reduce((acc, d) => acc + Math.pow(parseInt(d), power), 0);
    const isArmstrong = sum === n;
    const steps = digits.map(d => `${d}^${power}=${Math.pow(parseInt(d), power)}`).join(" + ") + ` = ${sum}`;
    setResult({ isArmstrong, steps });
  };

  return (
    <PageLayout title="Armstrong Number" subtitle="Check if a number is an Armstrong (narcissistic) number">
      <div className="max-w-lg mx-auto space-y-6">
        <div className="glass-card rounded-2xl p-6">
          <div className="w-12 h-12 rounded-2xl bg-teal-600/20 border border-teal-500/30 flex items-center justify-center mb-4">
            <Star size={24} className="text-teal-400" />
          </div>

          <div className="glass rounded-xl p-4 mb-5 text-sm text-muted-foreground">
            <span className="text-foreground font-semibold">Definition:</span> An Armstrong number is one where the sum of its digits raised to the power of the number of digits equals the number itself.
            <div className="text-violet-300 mt-1 font-mono">e.g. 153 = 1³ + 5³ + 3³ = 1 + 125 + 27 = 153</div>
          </div>

          <label className="text-sm font-medium text-muted-foreground mb-2 block">Enter a number</label>
          <div className="flex gap-2">
            <input type="number" value={input} onChange={e => { setInput(e.target.value); setResult(null); }}
              onKeyDown={e => e.key === "Enter" && check()}
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-violet-500/50 transition"
              placeholder="e.g. 153, 370, 407..." min="0" />
            <button onClick={check} className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-all flex items-center gap-1.5">
              <Search size={15} /> Check
            </button>
          </div>

          {result && (
            <div className={`mt-4 rounded-xl p-4 ${result.isArmstrong ? "bg-green-500/10 border border-green-500/30" : "bg-red-500/10 border border-red-500/30"}`}>
              <div className="flex items-center gap-2 mb-2">
                {result.isArmstrong ? <CheckCircle2 size={20} className="text-green-400" /> : <XCircle size={20} className="text-red-400" />}
                <span className={`font-semibold text-sm ${result.isArmstrong ? "text-green-400" : "text-red-400"}`}>
                  {input} is {result.isArmstrong ? "" : "NOT "}an Armstrong Number!
                </span>
              </div>
              <div className="font-mono text-xs text-muted-foreground">{result.steps}</div>
            </div>
          )}
        </div>

        <div className="glass-card rounded-2xl p-5">
          <div className="text-sm font-semibold text-muted-foreground mb-3">Known Armstrong Numbers</div>
          <div className="flex flex-wrap gap-2">
            {knownArmstrong.map(n => (
              <button key={n} onClick={() => { setInput(String(n)); setResult(null); setTimeout(check, 0); }}
                className="glass-btn px-3 py-1.5 rounded-lg text-sm text-teal-300 hover:text-teal-200 font-mono transition-all">
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
