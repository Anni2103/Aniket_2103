import { useState, useEffect, useRef } from "react";
import { PageLayout } from "@/components/PageLayout";
import { Bot, Mic, MicOff, Send, Volume2, ExternalLink } from "lucide-react";

interface Message {
  id: number;
  text: string;
  from: "user" | "bot";
  action?: string;
}

const commands: { pattern: RegExp; response: (m: RegExpMatchArray) => { text: string; action?: string } }[] = [
  { pattern: /open youtube/i, response: () => ({ text: "Opening YouTube for you!", action: "https://youtube.com" }) },
  { pattern: /open google/i, response: () => ({ text: "Opening Google!", action: "https://google.com" }) },
  { pattern: /open github/i, response: () => ({ text: "Opening GitHub!", action: "https://github.com" }) },
  { pattern: /open instagram/i, response: () => ({ text: "Opening Instagram!", action: "https://instagram.com" }) },
  { pattern: /open twitter/i, response: () => ({ text: "Opening Twitter/X!", action: "https://twitter.com" }) },
  { pattern: /open facebook/i, response: () => ({ text: "Opening Facebook!", action: "https://facebook.com" }) },
  { pattern: /open netflix/i, response: () => ({ text: "Opening Netflix!", action: "https://netflix.com" }) },
  { pattern: /what time/i, response: () => ({ text: `The current time is ${new Date().toLocaleTimeString()}.` }) },
  { pattern: /what.*(date|day)/i, response: () => ({ text: `Today is ${new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}.` }) },
  { pattern: /your name/i, response: () => ({ text: "I'm Aniket's AI Assistant, here to help you navigate this portfolio!" }) },
  { pattern: /who.*aniket/i, response: () => ({ text: "Aniket Singh is a full-stack developer passionate about React, TypeScript, and building beautiful web experiences." }) },
  { pattern: /hello|hi|hey/i, response: () => ({ text: "Hello! I'm your voice-enabled assistant. You can say things like 'Open YouTube', 'What time is it?', or ask me about Aniket Singh!" }) },
  { pattern: /help/i, response: () => ({ text: "I can help you with: opening websites (YouTube, Google, GitHub, etc.), checking time/date, telling you about Aniket Singh, and general conversation. Try saying 'Open YouTube'!" }) },
  { pattern: /weather/i, response: () => ({ text: "Check the Weather & Map page for city forecasts! You can also provide your OpenWeatherMap API key for live data." }) },
  { pattern: /joke/i, response: () => ({ text: "Why do programmers prefer dark mode? Because light attracts bugs! 😄" }) },
  { pattern: /thanks|thank you/i, response: () => ({ text: "You're welcome! Let me know if you need anything else." }) },
  { pattern: /portfolio/i, response: () => ({ text: "Aniket's portfolio showcases his skills in React, TypeScript, Node.js, and more. Check the Portfolio page!" }) },
];

const getBotResponse = (text: string) => {
  for (const cmd of commands) {
    const m = text.match(cmd.pattern);
    if (m) return cmd.response(m);
  }
  return { text: `I heard you say: "${text}". I'm still learning! Try asking me to open a website or ask 'what time is it?'` };
};

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, text: "Hi! I'm Aniket's AI assistant. Type or speak to me! Try saying 'Open YouTube' or 'What time is it?'", from: "bot" }
  ]);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(true);
  const recognitionRef = useRef<any>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) { setSupported(false); return; }
    const rec = new SpeechRecognition();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = "en-US";
    rec.onresult = (e: any) => {
      const transcript = e.results[0][0].transcript;
      setInput(transcript);
      handleSend(transcript);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recognitionRef.current = rec;
  }, []);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const handleSend = (text: string = input) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now(), text, from: "user" };
    const resp = getBotResponse(text);
    const botMsg: Message = { id: Date.now() + 1, text: resp.text, from: "bot", action: resp.action };

    setMessages(prev => [...prev, userMsg, botMsg]);
    setInput("");

    if (resp.action) setTimeout(() => window.open(resp.action, "_blank"), 800);

    // Text to speech
    if ("speechSynthesis" in window) {
      const utt = new SpeechSynthesisUtterance(resp.text);
      utt.rate = 0.9; utt.pitch = 1.1;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utt);
    }
  };

  const toggleListen = () => {
    if (listening) { recognitionRef.current?.stop(); setListening(false); }
    else { recognitionRef.current?.start(); setListening(true); }
  };

  return (
    <PageLayout title="AI Chatbot" subtitle="Voice-enabled assistant — speak commands or type them">
      <div className="max-w-2xl mx-auto">
        <div className="glass-card rounded-2xl overflow-hidden flex flex-col" style={{ height: "65vh" }}>
          {/* Header */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
            <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center">
              <Bot size={22} className="text-violet-400" />
            </div>
            <div>
              <div className="font-semibold text-sm text-foreground">Aniket's Assistant</div>
              <div className="flex items-center gap-1.5 text-xs text-green-400">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Online
              </div>
            </div>
            <div className="ml-auto flex items-center gap-1.5">
              <Volume2 size={14} className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Voice enabled</span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${msg.from === "user" ? "bg-violet-600 text-white rounded-br-sm" : "glass border border-white/10 text-foreground rounded-bl-sm"}`}>
                  {msg.text}
                  {msg.action && (
                    <div className="flex items-center gap-1 mt-1 text-xs opacity-80">
                      <ExternalLink size={10} /> Opening in new tab...
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <div className="border-t border-white/10 p-4">
            {!supported && (
              <div className="text-xs text-yellow-300/70 mb-2 text-center">Voice recognition not supported in this browser. Use text input.</div>
            )}
            <div className="flex gap-2">
              {supported && (
                <button onClick={toggleListen} className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all flex-shrink-0 ${listening ? "bg-red-600 animate-pulse" : "glass-btn text-muted-foreground"}`}>
                  {listening ? <MicOff size={18} className="text-white" /> : <Mic size={18} />}
                </button>
              )}
              <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSend()}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-violet-500/50"
                placeholder={listening ? "Listening..." : "Type a command or message..."} />
              <button onClick={() => handleSend()} className="w-11 h-11 rounded-xl bg-violet-600 hover:bg-violet-500 flex items-center justify-center text-white transition-all flex-shrink-0">
                <Send size={18} />
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {["Open YouTube", "What time is it?", "Tell me a joke", "Who is Aniket?"].map(s => (
                <button key={s} onClick={() => handleSend(s)} className="glass-btn px-2.5 py-1 rounded-lg text-xs text-violet-300">{s}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
