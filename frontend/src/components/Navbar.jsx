import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-white/20 backdrop-blur-lg dark:bg-slate-900/50">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="text-lg font-bold tracking-wider text-brand-primary">DEV.PORTFOLIO</a>
        <div className="flex items-center gap-6">
          {['about', 'skills', 'experience', 'projects', 'contact'].map((item) => (
            <a key={item} href={`#${item}`} className="hidden text-sm capitalize hover:text-brand-secondary md:inline-block">{item}</a>
          ))}
          <button onClick={toggleTheme} className="rounded-full border border-slate-300 p-2 dark:border-slate-700" aria-label="toggle theme">
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
