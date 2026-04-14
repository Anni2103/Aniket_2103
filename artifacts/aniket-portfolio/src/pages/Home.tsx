import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  LogIn, UserPlus, Hash, Timer, AlignJustify, Star, Palette, Gamepad2,
  BookUser, AlarmClock, MapPin, Bot, ImageIcon, User, ArrowRight, Cpu, Code2, Zap
} from "lucide-react";

const pages = [
  { href: "/login", label: "Login", icon: LogIn, color: "from-violet-500 to-purple-600", desc: "Secure authentication page" },
  { href: "/register", label: "Registration", icon: UserPlus, color: "from-purple-500 to-indigo-600", desc: "Create a new account" },
  { href: "/counter", label: "Counter", icon: Hash, color: "from-indigo-500 to-blue-600", desc: "Interactive click counter" },
  { href: "/stopwatch", label: "Stopwatch", icon: Timer, color: "from-blue-500 to-cyan-600", desc: "Precision time tracker" },
  { href: "/palindrome", label: "Palindrome", icon: AlignJustify, color: "from-cyan-500 to-teal-600", desc: "Check palindrome strings" },
  { href: "/armstrong", label: "Armstrong", icon: Star, color: "from-teal-500 to-green-600", desc: "Armstrong number checker" },
  { href: "/theme", label: "Theme Changer", icon: Palette, color: "from-green-500 to-lime-600", desc: "Customize app appearance" },
  { href: "/games", label: "Games", icon: Gamepad2, color: "from-lime-500 to-yellow-600", desc: "Play fun browser games" },
  { href: "/students", label: "Students", icon: BookUser, color: "from-yellow-500 to-orange-600", desc: "Student info management" },
  { href: "/alarm", label: "Alarm Clock", icon: AlarmClock, color: "from-orange-500 to-red-600", desc: "Set and manage alarms" },
  { href: "/weather", label: "Weather & Map", icon: MapPin, color: "from-red-500 to-rose-600", desc: "City forecasts & live map" },
  { href: "/chatbot", label: "Chatbot", icon: Bot, color: "from-rose-500 to-pink-600", desc: "Voice-enabled AI assistant" },
  { href: "/image-gen", label: "Image Generator", icon: ImageIcon, color: "from-pink-500 to-fuchsia-600", desc: "Generate AI images" },
  { href: "/portfolio", label: "Portfolio", icon: User, color: "from-fuchsia-500 to-violet-600", desc: "About me & my work" },
];

const stats = [
  { label: "Projects", value: "20+", icon: Code2 },
  { label: "Skills", value: "15+", icon: Cpu },
  { label: "Experience", value: "2+ Yrs", icon: Zap },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-animated dot-pattern">
      {/* Hero */}
      <section className="relative pt-28 pb-16 px-4 text-center overflow-hidden">
        {/* Glow orbs */}
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-32 right-1/4 w-64 h-64 bg-cyan-600/20 rounded-full blur-3xl pointer-events-none" />

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-sm text-violet-300 mb-6 border border-violet-500/30">
            <Zap size={14} className="text-violet-400" />
            Developer & Creator
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-3 leading-tight">
            <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent text-glow">TOOL BASED PROJECT</span>
          </h1>
          <div className="mb-5 space-y-1">
            <p className="md:text-3xl font-extrabold tracking-widest text-foreground uppercase mb-[0px] text-[1px] opacity-[0]">
              TOOL BASED PROJECT
            </p>
            <p className="md:text-base tracking-widest text-violet-300 uppercase text-[30px] font-semibold">
              UNDER THE GUIDANCE OF MISS GARGI MAM
            </p>
            <p className="md:text-base tracking-[0.25em] text-cyan-300 uppercase text-[30px] font-semibold">
              ANIKET SINGH
            </p>
          </div>
          <p className="text-base text-muted-foreground/70 max-w-xl mx-auto mb-10">
            I craft modern, interactive web experiences with cutting-edge technologies.
            Passionate about beautiful UI, clean code, and innovative solutions.
          </p>

          {/* Stats */}
          <div className="flex justify-center gap-4 mb-10 flex-wrap">
            {stats.map(({ label, value, icon: Icon }) => (
              <div key={label} className="glass-card rounded-2xl px-6 py-4 text-center min-w-[100px]">
                <Icon size={20} className="text-violet-400 mx-auto mb-1" />
                <div className="text-2xl font-bold text-foreground">{value}</div>
                <div className="text-xs text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-3 flex-wrap">
            <Link href="/portfolio">
              <button className="glass-btn px-6 py-3 rounded-xl font-semibold text-violet-300 flex items-center gap-2">
                View Portfolio <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/projects">
              <button className="px-6 py-3 rounded-xl font-semibold bg-violet-600 hover:bg-violet-500 text-white transition-all flex items-center gap-2 shadow-lg shadow-violet-900/30">
                Explore Projects <Code2 size={16} />
              </button>
            </Link>
          </div>
        </motion.div>
      </section>
      {/* Pages Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <h2 className="text-2xl font-bold text-center mb-2 text-foreground">Explore All Pages</h2>
          <p className="text-muted-foreground text-center mb-8 text-sm">Click any card to navigate to the feature</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {pages.map(({ href, label, icon: Icon, color, desc }, i) => (
            <motion.div key={href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i, duration: 0.4 }}>
              <Link href={href}>
                <div className="glass-card rounded-2xl p-4 cursor-pointer group hover:scale-105 transition-all duration-300 hover:border-white/20 text-center h-full">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform shadow-lg`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <div className="text-xs font-semibold text-foreground mb-1">{label}</div>
                  <div className="text-[10px] text-muted-foreground leading-tight hidden sm:block">{desc}</div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
      {/* About strip */}
      <section className="glass border-t border-white/5 py-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-3">About This Portfolio</h3>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl mx-auto">
            This is a complete React web application built with cutting-edge technologies including React, Vite, TypeScript, TailwindCSS, and Framer Motion.
            It features 14+ interactive pages including games, utilities, AI tools, and more — all wrapped in a stunning dark glassmorphism SaaS design.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {["React", "TypeScript", "Vite", "TailwindCSS", "Framer Motion", "Leaflet", "Web Speech API"].map(t => (
              <span key={t} className="glass px-3 py-1 rounded-full text-xs text-violet-300 border border-violet-500/20">{t}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
