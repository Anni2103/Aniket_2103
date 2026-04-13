import { PageLayout } from "@/components/PageLayout";
import { useTheme } from "@/context/ThemeContext";
import { Palette, Check, Sun, Moon } from "lucide-react";

const themes = [
  { id: "default", name: "Cosmic Purple", desc: "Deep purple & violet SaaS theme", gradient: "from-violet-600 to-purple-700", preview: ["#7c3aed", "#4f46e5", "#06b6d4"] },
  { id: "ocean", name: "Ocean Blue", desc: "Cool ocean depths", gradient: "from-cyan-600 to-blue-700", preview: ["#0ea5e9", "#06b6d4", "#0891b2"] },
  { id: "sunset", name: "Sunset Fire", desc: "Warm sunset gradients", gradient: "from-orange-500 to-red-600", preview: ["#f97316", "#ef4444", "#dc2626"] },
  { id: "forest", name: "Forest Green", desc: "Natural earthy greens", gradient: "from-green-600 to-teal-700", preview: ["#16a34a", "#059669", "#0d9488"] },
  { id: "rose", name: "Rose Garden", desc: "Elegant pink & rose", gradient: "from-pink-600 to-rose-700", preview: ["#ec4899", "#e11d48", "#9333ea"] },
  { id: "gold", name: "Golden Hour", desc: "Luxurious golden tones", gradient: "from-yellow-500 to-amber-600", preview: ["#eab308", "#f59e0b", "#d97706"] },
] as const;

export default function ThemeChanger() {
  const { colorTheme, mode, setColorTheme, toggleMode } = useTheme();

  return (
    <PageLayout title="Theme Changer" subtitle="Customize the entire app's color scheme and mode">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Mode toggle */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Palette size={20} className="text-violet-400" />
            <h3 className="font-semibold text-foreground">Display Mode</h3>
          </div>
          <div className="flex gap-3">
            <button onClick={() => mode === "dark" ? null : toggleMode()}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border transition-all font-medium text-sm ${mode === "dark" ? "bg-slate-900 border-violet-500/50 text-violet-300 shadow-lg shadow-violet-900/20" : "border-white/10 text-muted-foreground hover:border-white/20"}`}>
              <Moon size={16} /> Dark Mode
              {mode === "dark" && <Check size={14} className="text-green-400 ml-1" />}
            </button>
            <button onClick={() => mode === "light" ? null : toggleMode()}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border transition-all font-medium text-sm ${mode === "light" ? "bg-amber-50 border-amber-400/50 text-amber-700 shadow-lg" : "border-white/10 text-muted-foreground hover:border-white/20"}`}>
              <Sun size={16} /> Light Mode
              {mode === "light" && <Check size={14} className="text-green-600 ml-1" />}
            </button>
          </div>
        </div>

        {/* Color themes */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Palette size={20} className="text-violet-400" />
            <h3 className="font-semibold text-foreground">Color Theme</h3>
            <span className="text-xs text-muted-foreground">Applied globally across the entire app</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {themes.map(t => (
              <button key={t.id} onClick={() => setColorTheme(t.id as typeof colorTheme)}
                className={`relative p-4 rounded-xl border text-left transition-all ${colorTheme === t.id ? "border-white/30 shadow-lg scale-[1.02]" : "border-white/10 hover:border-white/20"} glass`}>
                {colorTheme === t.id && (
                  <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                    <Check size={12} className="text-white" />
                  </div>
                )}
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${t.gradient} shadow-lg`} />
                  <div>
                    <div className="font-semibold text-sm text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.desc}</div>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  {t.preview.map((c, i) => (
                    <div key={i} className="w-6 h-3 rounded-full" style={{ background: c }} />
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Preview */}
        <div className="glass-card rounded-2xl p-6">
          <h3 className="font-semibold text-foreground mb-4">Live Preview</h3>
          <div className="space-y-3">
            <div className="flex gap-2">
              <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">Primary Button</button>
              <button className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium">Secondary</button>
              <button className="px-4 py-2 rounded-lg border border-border text-foreground text-sm font-medium">Outline</button>
            </div>
            <div className="h-2 rounded-full bg-secondary overflow-hidden">
              <div className="h-full w-3/5 rounded-full bg-primary transition-all" />
            </div>
            <div className="p-4 rounded-xl bg-card border border-border">
              <div className="text-sm font-semibold text-card-foreground mb-1">Card Component</div>
              <div className="text-xs text-muted-foreground">This card reflects your current theme selection</div>
            </div>
            <div className="flex gap-2">
              {["Tag 1", "Tag 2", "Tag 3"].map(t => (
                <span key={t} className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium border border-primary/30">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
