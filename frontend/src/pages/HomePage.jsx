import { useMemo, useState } from "react";
import Section from "../components/Section";
import { useFetch } from "../hooks/useFetch";
import { contactService, projectService, skillService } from "../services/api";

const experiences = [
  { company: "TechNova", role: "Senior Full Stack Engineer", duration: "2023 - Present", highlights: "Led cloud-native portfolio platform and improved performance by 47%." },
  { company: "CodeSphere", role: "Software Engineer", duration: "2021 - 2023", highlights: "Built REST services and reusable UI system used by 6 products." }
];

const education = [
  { degree: "B.Tech in Computer Science", institution: "XYZ University", year: "2021" },
  { degree: "Spring Professional Certification", institution: "VMware", year: "2024" }
];

export default function HomePage() {
  const { data: projects, loading: projectLoading } = useFetch(projectService.getAll, []);
  const { data: skills } = useFetch(skillService.getAll, []);
  const [query, setQuery] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const filteredProjects = useMemo(
    () => projects.filter((p) => `${p.title} ${p.techStack}`.toLowerCase().includes(query.toLowerCase())),
    [projects, query]
  );

  const submitContact = async (event) => {
    event.preventDefault();
    try {
      await contactService.send(form);
      setStatus("Message sent successfully.");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("Unable to send message. Please try again.");
    }
  };

  return (
    <main>
      <section id="home" className="relative overflow-hidden px-6 py-24 text-center">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-primary/30 via-slate-900 to-brand-secondary/30" />
        <h1 className="text-5xl font-black md:text-7xl">Your Name</h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">Java + React Engineer building futuristic products.</p>
        <div className="mt-8 flex justify-center gap-4">
          <a href="#contact" className="rounded-full bg-brand-primary px-6 py-3 font-semibold text-white">Contact</a>
          <a href="#projects" className="rounded-full border border-brand-secondary px-6 py-3 font-semibold">Projects</a>
        </div>
      </section>

      <Section id="about" title="About Me">
        <div className="grid gap-6 rounded-2xl border border-white/20 bg-white/10 p-6 shadow-glass backdrop-blur-lg md:grid-cols-3">
          <img src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=600" alt="Profile" className="h-56 w-full rounded-xl object-cover" loading="lazy" />
          <p className="md:col-span-2">I design high-performance, secure full-stack products with a focus on architecture, DX, and user delight. I specialize in React, Spring Boot, cloud APIs, and performance engineering.</p>
        </div>
      </Section>

      <Section id="skills" title="Skills">
        <div className="grid gap-4 md:grid-cols-2">
          {skills.map((skill) => (
            <div key={skill.id} className="rounded-xl border border-slate-700/40 p-4">
              <div className="mb-2 flex justify-between"><span>{skill.name}</span><span>{skill.level}%</span></div>
              <div className="h-2 rounded-full bg-slate-700"><div style={{ width: `${skill.level}%` }} className="h-2 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary" /></div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <div className="space-y-4">
          {experiences.map((exp) => (
            <article key={exp.company} className="rounded-xl border border-slate-700/40 p-5">
              <h3 className="text-xl font-semibold">{exp.role} · {exp.company}</h3>
              <p className="text-sm text-slate-500">{exp.duration}</p>
              <p className="mt-2">{exp.highlights}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="education" title="Education">
        <div className="grid gap-4 md:grid-cols-2">
          {education.map((item) => (
            <article key={item.degree} className="rounded-xl border border-slate-700/40 p-5">
              <h3 className="font-semibold">{item.degree}</h3>
              <p>{item.institution}</p>
              <p className="text-sm text-slate-500">{item.year}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="projects" title="Projects">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by title or tech..." className="mb-6 w-full rounded-xl border border-slate-600 bg-transparent px-4 py-3" />
        {projectLoading ? <p>Loading projects...</p> : (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article key={project.id} className="rounded-xl border border-slate-700/40 p-5">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="my-2 text-sm text-slate-400">{project.techStack}</p>
                <p>{project.description}</p>
                <div className="mt-4 flex gap-3 text-sm">
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-brand-secondary">GitHub</a>
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-brand-secondary">Live</a>
                </div>
              </article>
            ))}
          </div>
        )}
      </Section>

      <Section id="contact" title="Contact">
        <form onSubmit={submitContact} className="grid gap-4 rounded-2xl border border-slate-700/40 p-6">
          <input required placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-lg border border-slate-600 bg-transparent px-4 py-3" />
          <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-lg border border-slate-600 bg-transparent px-4 py-3" />
          <textarea required placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={5} className="rounded-lg border border-slate-600 bg-transparent px-4 py-3" />
          <button className="rounded-lg bg-brand-primary px-4 py-3 font-semibold text-white">Send Message</button>
          <p className="text-sm text-slate-500">{status}</p>
        </form>
      </Section>
    </main>
  );
}
