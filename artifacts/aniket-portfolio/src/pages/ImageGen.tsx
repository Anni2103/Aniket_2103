import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { ImageIcon, Sparkles, Download, RefreshCw, Key, AlertCircle } from "lucide-react";

const STYLES = ["Realistic", "Digital Art", "Anime", "Oil Painting", "Watercolor", "Cyberpunk", "Minimal", "Fantasy"];
const SIZES = ["256x256", "512x512", "1024x1024"];

interface GeneratedImage {
  url: string;
  prompt: string;
  timestamp: string;
}

export default function ImageGen() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("Realistic");
  const [size, setSize] = useState("512x512");
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [apiKey, setApiKey] = useState(localStorage.getItem("openai_key") || "");
  const [showKey, setShowKey] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    if (!prompt.trim()) return;
    setLoading(true); setError("");

    const fullPrompt = `${prompt}, ${style} style, high quality, detailed`;

    if (apiKey) {
      try {
        const res = await fetch("https://api.openai.com/v1/images/generations", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` },
          body: JSON.stringify({ prompt: fullPrompt, n: 1, size, model: "dall-e-2" })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error?.message || "Generation failed");
        setImages(prev => [{ url: data.data[0].url, prompt: fullPrompt, timestamp: new Date().toLocaleTimeString() }, ...prev.slice(0, 5)]);
        setLoading(false);
        return;
      } catch (e: any) {
        setError(e.message);
        setLoading(false);
        return;
      }
    }

    // Demo mode - use picsum with seed
    await new Promise(r => setTimeout(r, 2000));
    const seed = Math.floor(Math.random() * 1000);
    const [w, h] = size.split("x").map(Number);
    const url = `https://picsum.photos/seed/${seed}/${Math.min(w, 400)}/${Math.min(h, 400)}`;
    setImages(prev => [{ url, prompt: fullPrompt, timestamp: new Date().toLocaleTimeString() }, ...prev.slice(0, 5)]);
    setLoading(false);
  };

  const saveKey = () => { localStorage.setItem("openai_key", apiKey); setShowKey(false); };

  const inspirations = [
    "A futuristic city floating in the clouds",
    "A dragon made of crystal and starlight",
    "Astronaut playing chess on the moon",
    "Abstract art of consciousness and dreams",
    "A forest where trees grow upside down",
    "Neon samurai in a cyberpunk city",
  ];

  return (
    <PageLayout title="Image Generator" subtitle="Generate AI images from text prompts">
      <div className="max-w-4xl mx-auto space-y-5">
        {/* Generator */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={20} className="text-violet-400" />
            <h3 className="font-semibold text-foreground">Create Image</h3>
            <button onClick={() => setShowKey(!showKey)} className="ml-auto flex items-center gap-1.5 glass-btn px-3 py-1.5 rounded-lg text-xs text-muted-foreground">
              <Key size={12} /> {apiKey ? "API Key Set" : "Add API Key"}
            </button>
          </div>

          {showKey && (
            <div className="flex gap-2 mb-4">
              <input type="password" value={apiKey} onChange={e => setApiKey(e.target.value)} placeholder="OpenAI API Key (sk-...)"
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-violet-500/50" />
              <button onClick={saveKey} className="px-4 py-2 rounded-xl bg-green-600 hover:bg-green-500 text-white text-sm font-medium">Save</button>
            </div>
          )}

          {!apiKey && (
            <div className="flex items-start gap-2 bg-blue-500/10 border border-blue-500/30 rounded-xl px-4 py-3 text-blue-300 text-xs mb-4">
              <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
              <span>Running in demo mode (random images). Add your OpenAI API key above for real DALL-E image generation.</span>
            </div>
          )}

          {error && (
            <div className="flex items-start gap-2 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-red-300 text-xs mb-4">
              <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <textarea value={prompt} onChange={e => setPrompt(e.target.value)} rows={3}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-violet-500/50 resize-none mb-4"
            placeholder="Describe the image you want to generate... e.g. 'A futuristic city at night with neon lights and flying cars'" />

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-xs text-muted-foreground mb-2 block font-medium uppercase tracking-wide">Style</label>
              <div className="flex flex-wrap gap-1.5">
                {STYLES.map(s => (
                  <button key={s} onClick={() => setStyle(s)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${style === s ? "bg-violet-600 text-white" : "glass-btn text-muted-foreground"}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-2 block font-medium uppercase tracking-wide">Size</label>
              <div className="flex gap-1.5">
                {SIZES.map(s => (
                  <button key={s} onClick={() => setSize(s)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${size === s ? "bg-violet-600 text-white" : "glass-btn text-muted-foreground"}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button onClick={generate} disabled={loading || !prompt.trim()}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-semibold text-sm transition-all shadow-lg shadow-violet-900/30 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? <><RefreshCw size={16} className="animate-spin" /> Generating...</> : <><Sparkles size={16} /> Generate Image</>}
          </button>

          {/* Inspirations */}
          <div className="mt-4">
            <div className="text-xs text-muted-foreground mb-2">Need inspiration? Click to use:</div>
            <div className="flex flex-wrap gap-1.5">
              {inspirations.map(ins => (
                <button key={ins} onClick={() => setPrompt(ins)} className="glass-btn px-2.5 py-1 rounded-lg text-xs text-violet-300">{ins}</button>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery */}
        {images.length > 0 && (
          <div className="glass-card rounded-2xl p-5">
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2"><ImageIcon size={16} className="text-violet-400" /> Generated Images</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {images.map((img, i) => (
                <div key={i} className="relative group rounded-xl overflow-hidden border border-white/10">
                  <img src={img.url} alt={img.prompt} className="w-full aspect-square object-cover" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                    <div className="text-white text-xs line-clamp-2 mb-2">{img.prompt}</div>
                    <div className="flex gap-2">
                      <a href={img.url} download={`ai-image-${i}.jpg`} target="_blank" rel="noreferrer"
                        className="flex items-center gap-1 text-xs text-white bg-violet-600/80 px-2 py-1 rounded-lg">
                        <Download size={10} /> Save
                      </a>
                      <span className="text-xs text-white/60 self-center">{img.timestamp}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  );
}
