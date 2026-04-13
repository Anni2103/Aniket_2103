import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { Eye, EyeOff, UserPlus, Mail, Lock, User } from "lucide-react";
import { Link } from "wouter";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.password || !form.confirm) { setError("Please fill all fields."); return; }
    if (!form.email.includes("@")) { setError("Enter a valid email."); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (form.password !== form.confirm) { setError("Passwords don't match."); return; }
    setSuccess(true);
  };

  return (
    <PageLayout title="Registration" subtitle="Create a new account">
      <div className="max-w-md mx-auto">
        <div className="glass-card rounded-2xl p-8">
          {success ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                <UserPlus size={32} className="text-green-400" />
              </div>
              <h2 className="text-xl font-bold text-green-400 mb-2">Account Created!</h2>
              <p className="text-muted-foreground text-sm">Welcome, {form.name}!</p>
              <button onClick={() => { setSuccess(false); setForm({ name: "", email: "", password: "", confirm: "" }); }}
                className="mt-6 glass-btn px-6 py-2 rounded-xl text-sm font-medium text-violet-300">
                Register Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="text-center mb-6">
                <div className="w-14 h-14 rounded-2xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center mx-auto mb-3">
                  <UserPlus size={28} className="text-purple-400" />
                </div>
                <h2 className="text-lg font-bold text-foreground">Create Account</h2>
              </div>

              {error && <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-red-400 text-sm">{error}</div>}

              {[
                { key: "name", label: "Full Name", type: "text", icon: User, placeholder: "Aniket Singh" },
                { key: "email", label: "Email", type: "email", icon: Mail, placeholder: "aniket@example.com" },
              ].map(({ key, label, type, icon: Icon, placeholder }) => (
                <div key={key}>
                  <label className="text-sm font-medium text-muted-foreground mb-1.5 block">{label}</label>
                  <div className="relative">
                    <Icon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input type={type} value={form[key as keyof typeof form]} onChange={handleChange(key as keyof typeof form)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 pl-9 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-violet-500/50 transition"
                      placeholder={placeholder} />
                  </div>
                </div>
              ))}

              {[
                { key: "password", label: "Password", placeholder: "Min 6 characters" },
                { key: "confirm", label: "Confirm Password", placeholder: "Repeat password" },
              ].map(({ key, label, placeholder }) => (
                <div key={key}>
                  <label className="text-sm font-medium text-muted-foreground mb-1.5 block">{label}</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input type={showPass ? "text" : "password"} value={form[key as keyof typeof form]} onChange={handleChange(key as keyof typeof form)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 pl-9 pr-10 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-violet-500/50 transition"
                      placeholder={placeholder} />
                    {key === "password" && (
                      <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    )}
                  </div>
                </div>
              ))}

              <button type="submit" className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-sm transition-all shadow-lg shadow-purple-900/30 flex items-center justify-center gap-2">
                <UserPlus size={16} /> Create Account
              </button>
              <p className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login" className="text-violet-400 hover:text-violet-300 font-medium">Login</Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
