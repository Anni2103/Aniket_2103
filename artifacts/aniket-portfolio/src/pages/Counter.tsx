import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { Plus, Minus, RotateCcw, Hash } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const color = count > 0 ? "text-green-400" : count < 0 ? "text-red-400" : "text-violet-400";

  return (
    <PageLayout title="Counter" subtitle="Interactive click counter with custom step">
      <div className="max-w-md mx-auto">
        <div className="glass-card rounded-2xl p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center mx-auto mb-6">
            <Hash size={32} className="text-indigo-400" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={count} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 1.2, opacity: 0 }} transition={{ duration: 0.2 }}
              className={`text-7xl font-black mb-6 ${color}`}>
              {count}
            </motion.div>
          </AnimatePresence>

          <div className="mb-6">
            <label className="text-sm text-muted-foreground mb-2 block">Step Size</label>
            <div className="flex items-center justify-center gap-3">
              {[1, 5, 10, 100].map(s => (
                <button key={s} onClick={() => setStep(s)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${step === s ? "bg-violet-600 text-white" : "glass-btn text-muted-foreground"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-4">
            <button onClick={() => setCount(c => c - step)}
              className="w-16 h-16 rounded-2xl glass-btn flex items-center justify-center text-red-400 hover:text-red-300 transition-all text-2xl font-bold">
              <Minus size={24} />
            </button>
            <button onClick={() => setCount(0)}
              className="w-12 h-12 rounded-xl glass-btn flex items-center justify-center text-muted-foreground hover:text-foreground transition-all">
              <RotateCcw size={18} />
            </button>
            <button onClick={() => setCount(c => c + step)}
              className="w-16 h-16 rounded-2xl glass-btn flex items-center justify-center text-green-400 hover:text-green-300 transition-all text-2xl font-bold">
              <Plus size={24} />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            <div className="glass rounded-xl p-3">
              <div className="text-lg font-bold text-green-400">{count > 0 ? count : 0}</div>
              <div className="text-xs text-muted-foreground">Positive</div>
            </div>
            <div className="glass rounded-xl p-3">
              <div className="text-lg font-bold text-violet-400">{step}</div>
              <div className="text-xs text-muted-foreground">Step</div>
            </div>
            <div className="glass rounded-xl p-3">
              <div className="text-lg font-bold text-red-400">{count < 0 ? Math.abs(count) : 0}</div>
              <div className="text-xs text-muted-foreground">Negative</div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
