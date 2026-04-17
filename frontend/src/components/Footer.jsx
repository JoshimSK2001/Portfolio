export default function Footer() {
  return (
    <footer className="border-t border-slate-800/30 py-8 text-center text-sm text-slate-500">
      © {new Date().getFullYear()} Your Name. Crafted with React + Spring Boot.
    </footer>
  );
}
