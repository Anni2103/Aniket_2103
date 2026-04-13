import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { LogIn, UserPlus, Hash, Timer, AlignJustify, Star, Palette, Gamepad2, BookUser, AlarmClock, MapPin, Bot, ImageIcon, ArrowRight } from "lucide-react";

const projects = [
  { href: "/login", label: "Login Page", icon: LogIn, color: "from-violet-500 to-purple-600", tags: ["Form Validation", "Authentication UI", "UX"], desc: "A beautiful login form with email/password validation, show/hide password toggle, and success feedback. Styled with glassmorphism design." },
  { href: "/register", label: "Registration", icon: UserPlus, color: "from-purple-500 to-indigo-600", tags: ["Form Validation", "User Registration", "React State"], desc: "Complete registration form with multi-field validation, password confirmation, and smooth success animation." },
  { href: "/counter", label: "Counter App", icon: Hash, color: "from-indigo-500 to-blue-600", tags: ["useState", "Custom Step", "Animations"], desc: "Interactive counter with increment/decrement/reset controls and adjustable step size. Includes animated number transitions." },
  { href: "/stopwatch", label: "Stopwatch", icon: Timer, color: "from-blue-500 to-cyan-600", tags: ["useEffect", "Timers", "SVG Animation"], desc: "Precision stopwatch with SVG animated dial, start/pause/reset, and lap recording functionality." },
  { href: "/palindrome", label: "Palindrome Checker", icon: AlignJustify, color: "from-cyan-500 to-teal-600", tags: ["String Logic", "Visual Feedback", "Examples"], desc: "Checks if input is a palindrome with character-by-character visual highlighting and quick-try examples." },
  { href: "/armstrong", label: "Armstrong Checker", icon: Star, color: "from-teal-500 to-green-600", tags: ["Math Logic", "Explanation", "Examples"], desc: "Checks Armstrong numbers with full step-by-step mathematical explanation and a list of known Armstrong numbers." },
  { href: "/theme", label: "Theme Changer", icon: Palette, color: "from-green-500 to-lime-600", tags: ["Global Theme", "Dark/Light Mode", "CSS Variables"], desc: "6 color themes + dark/light toggle that applies globally across the entire app using CSS custom properties and React Context." },
  { href: "/games", label: "Browser Games", icon: Gamepad2, color: "from-lime-500 to-yellow-600", tags: ["Snake Game", "Memory Match", "Game Logic"], desc: "Two complete browser games: Snake (keyboard & button controls) and Memory Match card game with score tracking." },
  { href: "/students", label: "Student Records", icon: BookUser, color: "from-yellow-500 to-orange-600", tags: ["CRUD", "Table", "Search & Filter"], desc: "Full CRUD student management with add/edit/delete, grade calculation, department filter, and stats." },
  { href: "/alarm", label: "Alarm Clock", icon: AlarmClock, color: "from-orange-500 to-red-600", tags: ["SVG Clock", "Web Audio API", "useEffect"], desc: "Real-time analog clock with alarm management, Web Audio API beeping, and animated bell notifications." },
  { href: "/weather", label: "Weather & Map", icon: MapPin, color: "from-red-500 to-rose-600", tags: ["OpenWeatherMap", "Leaflet.js", "API Integration"], desc: "City weather with temperature, humidity, wind speed, 5-day trend, and interactive Leaflet map with marker." },
  { href: "/chatbot", label: "AI Chatbot", icon: Bot, color: "from-rose-500 to-pink-600", tags: ["Web Speech API", "Voice Commands", "TTS"], desc: "Voice-enabled chatbot that can open YouTube/Google/etc., answer questions, and speak responses using Text-to-Speech." },
  { href: "/image-gen", label: "Image Generator", icon: ImageIcon, color: "from-pink-500 to-fuchsia-600", tags: ["DALL-E API", "OpenAI", "Image Gallery"], desc: "Generate AI images via DALL-E with style presets, multiple sizes, and an image gallery with download support." },
];

export default function Projects() {
  return (
    <PageLayout title="All Projects" subtitle="Explore every feature and mini-project in this portfolio">
      <div className="grid md:grid-cols-2 gap-4">
        {projects.map(({ href, label, icon: Icon, color, tags, desc }) => (
          <Link key={href} href={href}>
            <div className="glass-card rounded-2xl p-5 cursor-pointer group hover:scale-[1.01] hover:border-white/20 transition-all duration-300 h-full">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon size={22} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-sm text-foreground">{label}</h3>
                    <ArrowRight size={14} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-3">{desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {tags.map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] text-muted-foreground">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </PageLayout>
  );
}
