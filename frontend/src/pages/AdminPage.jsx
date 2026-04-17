import { useState } from "react";
import { authService, projectService } from "../services/api";

export default function AdminPage() {
  const [token, setToken] = useState("");
  const [login, setLogin] = useState({ email: "", password: "" });
  const [project, setProject] = useState({ title: "", description: "", techStack: "", githubUrl: "", liveUrl: "" });
  const [message, setMessage] = useState("");

  const loginAdmin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await authService.login(login);
      setToken(data.token);
      setMessage("Admin logged in.");
    } catch {
      setMessage("Invalid credentials.");
    }
  };

  const createProject = async (e) => {
    e.preventDefault();
    try {
      await projectService.create(project, token);
      setMessage("Project created.");
      setProject({ title: "", description: "", techStack: "", githubUrl: "", liveUrl: "" });
    } catch {
      setMessage("Project creation failed.");
    }
  };

  return (
    <main className="mx-auto grid max-w-5xl gap-8 px-6 py-16 md:grid-cols-[240px_1fr]">
      <aside className="rounded-xl border border-slate-700/40 p-4">
        <h2 className="font-bold">Dashboard</h2>
        <ul className="mt-4 space-y-2 text-sm text-slate-500">
          <li>Manage Skills</li>
          <li>Manage Experience</li>
          <li>Manage Education</li>
          <li>Manage Projects</li>
        </ul>
      </aside>

      <section className="space-y-8">
        <form onSubmit={loginAdmin} className="grid gap-3 rounded-xl border border-slate-700/40 p-6">
          <h3 className="text-xl font-semibold">Admin Login</h3>
          <input required type="email" placeholder="Email" value={login.email} onChange={(e) => setLogin({ ...login, email: e.target.value })} className="rounded-lg border border-slate-600 bg-transparent px-3 py-2" />
          <input required type="password" placeholder="Password" value={login.password} onChange={(e) => setLogin({ ...login, password: e.target.value })} className="rounded-lg border border-slate-600 bg-transparent px-3 py-2" />
          <button className="rounded-lg bg-brand-primary px-4 py-2 text-white">Login</button>
        </form>

        <form onSubmit={createProject} className="grid gap-3 rounded-xl border border-slate-700/40 p-6">
          <h3 className="text-xl font-semibold">Add Project</h3>
          {Object.keys(project).map((key) => (
            <input
              key={key}
              required
              placeholder={key}
              value={project[key]}
              onChange={(e) => setProject({ ...project, [key]: e.target.value })}
              className="rounded-lg border border-slate-600 bg-transparent px-3 py-2"
            />
          ))}
          <button className="rounded-lg bg-brand-secondary px-4 py-2 font-semibold text-slate-900" disabled={!token}>Save Project</button>
        </form>
        <p className="text-sm text-slate-500">{message}</p>
      </section>
    </main>
  );
}
