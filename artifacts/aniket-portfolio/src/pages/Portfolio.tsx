import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { motion } from "framer-motion";
import {
  Github, Linkedin, Twitter, Instagram, Mail, Phone, MapPin, ExternalLink,
  Code2, Database, Globe, Smartphone, Cpu, Star, Award, Briefcase, GraduationCap,
  MessageSquare, Send, User, CheckCircle2, Download
} from "lucide-react";

const skills = [
  { name: "React.js", level: 90, category: "Frontend", color: "from-cyan-500 to-blue-500" },
  { name: "TypeScript", level: 85, category: "Frontend", color: "from-blue-500 to-indigo-500" },
  { name: "JavaScript", level: 92, category: "Frontend", color: "from-yellow-500 to-orange-500" },
  { name: "HTML/CSS", level: 95, category: "Frontend", color: "from-orange-500 to-red-500" },
  { name: "TailwindCSS", level: 88, category: "Frontend", color: "from-cyan-400 to-teal-500" },
  { name: "Node.js", level: 78, category: "Backend", color: "from-green-500 to-emerald-600" },
  { name: "Express.js", level: 75, category: "Backend", color: "from-emerald-500 to-green-600" },
  { name: "PostgreSQL", level: 70, category: "Database", color: "from-blue-400 to-indigo-500" },
  { name: "MongoDB", level: 72, category: "Database", color: "from-green-400 to-lime-500" },
  { name: "Git/GitHub", level: 85, category: "Tools", color: "from-gray-500 to-slate-600" },
  { name: "Figma", level: 65, category: "Design", color: "from-purple-500 to-violet-600" },
  { name: "Python", level: 68, category: "Backend", color: "from-yellow-500 to-amber-600" },
];

const projects = [
  { title: "E-Commerce Platform", desc: "Full-stack e-commerce site with cart, payments, and admin dashboard.", tags: ["React", "Node.js", "MongoDB"], color: "from-violet-500 to-purple-600" },
  { title: "Task Management App", desc: "Kanban-style project management tool with real-time updates.", tags: ["React", "TypeScript", "PostgreSQL"], color: "from-cyan-500 to-blue-600" },
  { title: "Social Media Clone", desc: "Instagram-like app with posts, stories, and live chat.", tags: ["React", "Express", "Socket.io"], color: "from-pink-500 to-rose-600" },
  { title: "Weather Dashboard", desc: "Real-time weather tracking with maps and 5-day forecasts.", tags: ["React", "OpenWeather API", "Leaflet"], color: "from-teal-500 to-green-600" },
  { title: "AI Chatbot", desc: "Voice-enabled assistant with NLP capabilities and web commands.", tags: ["React", "Web Speech API"], color: "from-orange-500 to-amber-600" },
  { title: "Portfolio Website", desc: "This very portfolio with 14+ interactive features and SaaS design.", tags: ["React", "TypeScript", "TailwindCSS"], color: "from-fuchsia-500 to-violet-600" },
];

const experience = [
  { role: "Frontend Developer Intern", company: "TechStartup Pvt. Ltd.", period: "Jan 2024 – Jun 2024", desc: "Built responsive UIs with React and TailwindCSS. Improved load time by 40% through code optimization." },
  { role: "Freelance Web Developer", company: "Self-Employed", period: "2023 – Present", desc: "Delivered 10+ web projects for clients. Specialized in React, Node.js, and database design." },
];

const accounts = [
  { label: "GitHub", icon: Github, url: "https://github.com", handle: "@aniket-singh", color: "hover:text-gray-300" },
  { label: "LinkedIn", icon: Linkedin, url: "https://linkedin.com", handle: "Aniket Singh", color: "hover:text-blue-400" },
  { label: "Twitter", icon: Twitter, url: "https://twitter.com", handle: "@aniket_dev", color: "hover:text-sky-400" },
  { label: "Instagram", icon: Instagram, url: "https://instagram.com", handle: "@aniket.singh", color: "hover:text-pink-400" },
  { label: "Email", icon: Mail, url: "mailto:aniket@example.com", handle: "aniket@example.com", color: "hover:text-violet-400" },
];

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState("about");
  const [feedbackForm, setFeedbackForm] = useState({ name: "", email: "", message: "" });
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [skillCategory, setSkillCategory] = useState("All");

  const categories = ["All", "Frontend", "Backend", "Database", "Tools", "Design"];
  const filteredSkills = skillCategory === "All" ? skills : skills.filter(s => s.category === skillCategory);

  const tabs = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "accounts", label: "Accounts" },
    { id: "feedback", label: "Feedback" },
  ];

  return (
    <PageLayout title="My Portfolio" subtitle="Developer, Creator, Tech Enthusiast">
      {/* Hero Card */}
      <div className="glass-card rounded-2xl p-6 md:p-8 mb-6">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          {/* Photo */}
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="w-36 h-44 rounded-2xl overflow-hidden border-2 border-violet-500/40 shadow-xl shadow-violet-900/30 glow-primary">
                <img src="/aniket.jpeg" alt="Aniket Singh" className="w-full h-full object-cover object-top" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-green-500 border-2 border-background flex items-center justify-center">
                <span className="text-white text-xs font-bold">✓</span>
              </div>
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 glass px-3 py-1 rounded-full text-xs text-violet-300 border border-violet-500/20 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Available for opportunities
            </div>
            <h1 className="text-3xl md:text-4xl font-black mb-2 bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              ANIKET SINGH
            </h1>
            <p className="text-lg font-medium text-foreground mb-2">Full-Stack Developer & React Specialist</p>
            <p className="text-muted-foreground text-sm mb-4 max-w-lg">
              I'm a passionate developer from India with expertise in modern web technologies.
              I love building sleek, performant applications that solve real-world problems.
              When not coding, I explore new tech and contribute to open-source projects.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-muted-foreground mb-4">
              <span className="flex items-center gap-1.5"><MapPin size={14} className="text-violet-400" /> India</span>
              <span className="flex items-center gap-1.5"><Mail size={14} className="text-cyan-400" /> aniket@example.com</span>
              <span className="flex items-center gap-1.5"><Phone size={14} className="text-green-400" /> +91 98765 43210</span>
            </div>
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              {accounts.map(a => (
                <a key={a.label} href={a.url} target="_blank" rel="noreferrer"
                  className={`glass-btn p-2 rounded-lg text-muted-foreground ${a.color} transition-all`}>
                  <a.icon size={16} />
                </a>
              ))}
              <button className="glass-btn px-4 py-2 rounded-lg text-sm text-violet-300 flex items-center gap-2">
                <Download size={14} /> Download CV
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 glass rounded-xl p-1 mb-6 overflow-x-auto">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${activeTab === tab.id ? "bg-violet-600 text-white shadow-lg" : "text-muted-foreground hover:text-foreground"}`}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>

        {activeTab === "about" && (
          <div className="grid md:grid-cols-2 gap-5">
            <div className="glass-card rounded-2xl p-5">
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2"><User size={16} className="text-violet-400" /> About Me</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Hi! I'm Aniket Singh, a dedicated full-stack web developer with a deep passion for creating elegant digital experiences.
                I specialize in React ecosystem, TypeScript, and modern backend technologies.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                My journey began with curiosity about how websites work, which quickly evolved into a full-blown passion for software development.
                I believe great code is not just functional — it's clean, maintainable, and a pleasure to work with.
              </p>
            </div>
            <div className="space-y-3">
              {[
                { icon: GraduationCap, label: "Education", value: "B.Tech in Computer Science", color: "text-blue-400" },
                { icon: Award, label: "Certifications", value: "React Certified Developer, AWS Cloud Practitioner", color: "text-yellow-400" },
                { icon: Globe, label: "Languages", value: "English, Hindi", color: "text-green-400" },
                { icon: Cpu, label: "Interests", value: "AI/ML, Open Source, UI/UX Design", color: "text-violet-400" },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="glass-card rounded-xl p-4 flex items-start gap-3">
                  <Icon size={18} className={`${color} flex-shrink-0 mt-0.5`} />
                  <div><div className="text-xs font-semibold text-muted-foreground">{label}</div><div className="text-sm text-foreground mt-0.5">{value}</div></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "skills" && (
          <div className="space-y-4">
            <div className="flex gap-2 flex-wrap">
              {categories.map(c => (
                <button key={c} onClick={() => setSkillCategory(c)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${skillCategory === c ? "bg-violet-600 text-white" : "glass-btn text-muted-foreground"}`}>
                  {c}
                </button>
              ))}
            </div>
            <div className="glass-card rounded-2xl p-5 grid md:grid-cols-2 gap-4">
              {filteredSkills.map(skill => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-sm font-medium text-foreground">{skill.name}</span>
                    <span className="text-xs text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${skill.level}%` }} transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-full rounded-full bg-gradient-to-r ${skill.color}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "projects" && (
          <div className="grid md:grid-cols-2 gap-4">
            {projects.map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                className="glass-card rounded-2xl p-5 group hover:scale-[1.01] transition-transform">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center mb-3 shadow-lg`}>
                  <Code2 size={20} className="text-white" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{p.title}</h3>
                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs text-muted-foreground">{tag}</span>
                  ))}
                </div>
                <div className="mt-3 flex gap-2">
                  <button className="flex items-center gap-1.5 text-xs text-violet-400 hover:text-violet-300 transition-colors">
                    <ExternalLink size={12} /> View Project
                  </button>
                  <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
                    <Github size={12} /> GitHub
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === "experience" && (
          <div className="space-y-4">
            {experience.map((e, i) => (
              <div key={i} className="glass-card rounded-2xl p-5 flex gap-4">
                <div className="flex-shrink-0 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center">
                    <Briefcase size={18} className="text-violet-400" />
                  </div>
                  {i < experience.length - 1 && <div className="w-0.5 flex-1 mt-2 bg-white/10" />}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{e.role}</h3>
                  <div className="text-sm text-violet-300 mb-0.5">{e.company}</div>
                  <div className="text-xs text-muted-foreground mb-2">{e.period}</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "accounts" && (
          <div className="grid sm:grid-cols-2 gap-4">
            {accounts.map(a => (
              <a key={a.label} href={a.url} target="_blank" rel="noreferrer"
                className="glass-card rounded-2xl p-5 flex items-center gap-4 hover:border-violet-500/30 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <a.icon size={22} className={`text-muted-foreground ${a.color}`} />
                </div>
                <div>
                  <div className="font-semibold text-sm text-foreground">{a.label}</div>
                  <div className="text-xs text-muted-foreground">{a.handle}</div>
                </div>
                <ExternalLink size={14} className="ml-auto text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            ))}
          </div>
        )}

        {activeTab === "feedback" && (
          <div className="max-w-lg mx-auto">
            <div className="glass-card rounded-2xl p-6">
              {feedbackSent ? (
                <div className="text-center py-8">
                  <CheckCircle2 size={48} className="text-green-400 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-green-400 mb-2">Thanks for your feedback!</h3>
                  <p className="text-muted-foreground text-sm">I appreciate your time and will get back to you soon.</p>
                  <button onClick={() => { setFeedbackSent(false); setFeedbackForm({ name: "", email: "", message: "" }); }}
                    className="mt-4 glass-btn px-6 py-2 rounded-xl text-sm text-violet-300">Send Another</button>
                </div>
              ) : (
                <form onSubmit={e => { e.preventDefault(); setFeedbackSent(true); }} className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <MessageSquare size={18} className="text-violet-400" />
                    <h3 className="font-semibold text-foreground">Send Feedback</h3>
                  </div>
                  {[
                    { key: "name", label: "Name", type: "text", placeholder: "Your name" },
                    { key: "email", label: "Email", type: "email", placeholder: "your@email.com" },
                  ].map(({ key, label, type, placeholder }) => (
                    <div key={key}>
                      <label className="text-sm text-muted-foreground mb-1.5 block">{label}</label>
                      <input type={type} value={feedbackForm[key as keyof typeof feedbackForm]}
                        onChange={e => setFeedbackForm(f => ({ ...f, [key]: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-violet-500/50"
                        placeholder={placeholder} required />
                    </div>
                  ))}
                  <div>
                    <label className="text-sm text-muted-foreground mb-1.5 block">Message</label>
                    <textarea value={feedbackForm.message} onChange={e => setFeedbackForm(f => ({ ...f, message: e.target.value }))} rows={4} required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-violet-500/50 resize-none"
                      placeholder="Share your thoughts, suggestions, or feedback..." />
                  </div>
                  <button type="submit" className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-semibold text-sm flex items-center justify-center gap-2">
                    <Send size={16} /> Send Feedback
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </PageLayout>
  );
}
