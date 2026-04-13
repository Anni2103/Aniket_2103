import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { BookUser, Plus, Trash2, Edit2, Check, X, Search } from "lucide-react";

interface Student {
  id: number;
  name: string;
  marks: number;
  department: string;
  grade: string;
}

const getGrade = (marks: number) => {
  if (marks >= 90) return "A+";
  if (marks >= 80) return "A";
  if (marks >= 70) return "B";
  if (marks >= 60) return "C";
  if (marks >= 50) return "D";
  return "F";
};

const DEPTS = ["Computer Science", "Electronics", "Mechanical", "Civil", "Mathematics", "Physics", "Chemistry"];

const seed: Student[] = [
  { id: 1, name: "Rahul Sharma", marks: 87, department: "Computer Science", grade: "A" },
  { id: 2, name: "Priya Singh", marks: 95, department: "Electronics", grade: "A+" },
  { id: 3, name: "Arjun Gupta", marks: 72, department: "Mechanical", grade: "B" },
];

export default function Students() {
  const [students, setStudents] = useState<Student[]>(seed);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", marks: "", department: DEPTS[0] });
  const [adding, setAdding] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", marks: "", department: "" });

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.department.toLowerCase().includes(search.toLowerCase())
  );

  const addStudent = () => {
    if (!form.name || !form.marks) return;
    const marks = parseInt(form.marks);
    if (marks < 0 || marks > 100) return;
    setStudents(prev => [...prev, { id: Date.now(), name: form.name, marks, department: form.department, grade: getGrade(marks) }]);
    setForm({ name: "", marks: "", department: DEPTS[0] });
    setAdding(false);
  };

  const deleteStudent = (id: number) => setStudents(prev => prev.filter(s => s.id !== id));

  const startEdit = (s: Student) => { setEditId(s.id); setEditForm({ name: s.name, marks: String(s.marks), department: s.department }); };

  const saveEdit = (id: number) => {
    const marks = parseInt(editForm.marks);
    setStudents(prev => prev.map(s => s.id === id ? { ...s, name: editForm.name, marks, department: editForm.department, grade: getGrade(marks) } : s));
    setEditId(null);
  };

  const gradeColor = (g: string) => ({ "A+": "text-green-400", A: "text-emerald-400", B: "text-blue-400", C: "text-yellow-400", D: "text-orange-400", F: "text-red-400" }[g] || "text-muted-foreground");

  return (
    <PageLayout title="Student Information" subtitle="Manage student records with grades and departments">
      <div className="space-y-4">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 pl-9 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-violet-500/50"
              placeholder="Search by name or department..." />
          </div>
          <button onClick={() => setAdding(!adding)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-all">
            <Plus size={16} /> Add Student
          </button>
        </div>

        {/* Add form */}
        {adding && (
          <div className="glass-card rounded-2xl p-5">
            <h3 className="font-semibold text-sm text-foreground mb-3 flex items-center gap-2"><BookUser size={16} className="text-violet-400" /> New Student</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
              <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-violet-500/50"
                placeholder="Student Name" />
              <input type="number" min="0" max="100" value={form.marks} onChange={e => setForm(f => ({ ...f, marks: e.target.value }))}
                className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-violet-500/50"
                placeholder="Marks (0-100)" />
              <select value={form.department} onChange={e => setForm(f => ({ ...f, department: e.target.value }))}
                className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-foreground focus:outline-none focus:border-violet-500/50">
                {DEPTS.map(d => <option key={d} value={d} className="bg-gray-900">{d}</option>)}
              </select>
            </div>
            <div className="flex gap-2">
              <button onClick={addStudent} className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-500 text-white text-sm font-medium"><Check size={14} /> Save</button>
              <button onClick={() => setAdding(false)} className="flex items-center gap-1.5 px-4 py-2 rounded-lg glass-btn text-muted-foreground text-sm"><X size={14} /> Cancel</button>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Total Students", value: students.length, color: "text-violet-400" },
            { label: "Avg Marks", value: students.length ? (students.reduce((a, s) => a + s.marks, 0) / students.length).toFixed(1) : 0, color: "text-cyan-400" },
            { label: "Top Scorers", value: students.filter(s => s.marks >= 90).length, color: "text-green-400" },
          ].map(({ label, value, color }) => (
            <div key={label} className="glass-card rounded-xl p-4 text-center">
              <div className={`text-2xl font-bold ${color}`}>{value}</div>
              <div className="text-xs text-muted-foreground">{label}</div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-white/10">
                <tr>
                  {["#", "Name", "Department", "Marks", "Grade", "Actions"].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={6} className="text-center py-12 text-muted-foreground text-sm">No students found</td></tr>
                ) : filtered.map((s, i) => (
                  <tr key={s.id} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                    <td className="px-4 py-3 text-muted-foreground">{i + 1}</td>
                    <td className="px-4 py-3 font-medium text-foreground">
                      {editId === s.id ? (
                        <input value={editForm.name} onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))}
                          className="bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-sm text-foreground focus:outline-none" />
                      ) : s.name}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {editId === s.id ? (
                        <select value={editForm.department} onChange={e => setEditForm(f => ({ ...f, department: e.target.value }))}
                          className="bg-gray-900 border border-white/10 rounded-lg px-2 py-1 text-sm text-foreground focus:outline-none">
                          {DEPTS.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                      ) : s.department}
                    </td>
                    <td className="px-4 py-3">
                      {editId === s.id ? (
                        <input type="number" min="0" max="100" value={editForm.marks} onChange={e => setEditForm(f => ({ ...f, marks: e.target.value }))}
                          className="bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-sm text-foreground focus:outline-none w-20" />
                      ) : (
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-white/10 rounded-full max-w-[60px]">
                            <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500" style={{ width: `${s.marks}%` }} />
                          </div>
                          <span className="font-mono">{s.marks}</span>
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`font-bold text-base ${gradeColor(s.grade)}`}>{s.grade}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        {editId === s.id ? (
                          <>
                            <button onClick={() => saveEdit(s.id)} className="p-1.5 rounded-lg bg-green-600/20 text-green-400 hover:bg-green-600/40"><Check size={14} /></button>
                            <button onClick={() => setEditId(null)} className="p-1.5 rounded-lg bg-white/5 text-muted-foreground hover:bg-white/10"><X size={14} /></button>
                          </>
                        ) : (
                          <>
                            <button onClick={() => startEdit(s)} className="p-1.5 rounded-lg bg-blue-600/20 text-blue-400 hover:bg-blue-600/40"><Edit2 size={14} /></button>
                            <button onClick={() => deleteStudent(s.id)} className="p-1.5 rounded-lg bg-red-600/20 text-red-400 hover:bg-red-600/40"><Trash2 size={14} /></button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
