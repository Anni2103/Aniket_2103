import { Link, useLocation } from "wouter";
import { Moon, Sun, Menu, X, Home, User, Code2, Gamepad2, BookUser, AlarmClock, MapPin, Bot, ImageIcon, LogIn } from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/context/ThemeContext";

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/portfolio", label: "Portfolio", icon: User },
  { href: "/projects", label: "Projects", icon: Code2 },
  { href: "/games", label: "Games", icon: Gamepad2 },
  { href: "/students", label: "Students", icon: BookUser },
  { href: "/alarm", label: "Alarm", icon: AlarmClock },
  { href: "/weather", label: "Weather & Map", icon: MapPin },
  { href: "/chatbot", label: "Chatbot", icon: Bot },
  { href: "/image-gen", label: "Image Gen", icon: ImageIcon },
  { href: "/login", label: "Login", icon: LogIn },
];

export function Navbar() {
  const { mode, toggleMode } = useTheme();
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
        <Link href="/" className="font-bold text-lg tracking-wide bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
          ANIKET SINGH
        </Link>

        {/* Desktop links (hidden on small) */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.slice(0,6).map(({ href, label }) => (
            <Link key={href} href={href}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${location === href ? "glass-btn text-violet-300" : "text-muted-foreground hover:text-foreground hover:bg-white/5"}`}>
              {label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button onClick={toggleMode} className="glass-btn p-2 rounded-lg text-muted-foreground hover:text-foreground transition-all">
            {mode === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setOpen(!open)} className="glass-btn p-2 rounded-lg text-muted-foreground hover:text-foreground transition-all lg:hidden">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden glass border-t border-white/10 px-4 py-3 grid grid-cols-2 gap-2">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${location === href ? "glass-btn text-violet-300" : "text-muted-foreground hover:text-foreground hover:bg-white/5"}`}>
              <Icon size={14} />
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
