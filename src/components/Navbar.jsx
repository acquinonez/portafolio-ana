export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-20">

          <div>
            <h1 className="text-xl font-bold tracking-wide text-white">
              Ana Quiñonez
            </h1>

            <span className="text-xs text-cyan-400">
              QA Lead
            </span>
          </div>

          <nav className="hidden md:flex gap-8">
            
            <a
              href="#experience"
              className="text-slate-300 hover:text-cyan-400 transition"
            >
              Experiencia
            </a>
            <a
              href="#skills"
              className="text-slate-300 hover:text-cyan-400 transition"
            >
              Skills
            </a>

            <a
              href="#projects"
              className="text-slate-300 hover:text-cyan-400 transition"
            >
              Proyectos
            </a>

            <a
              href="#contact"
              className="text-slate-300 hover:text-cyan-400 transition"
            >
              Contacto
            </a>

          </nav>

        </div>

      </div>
    </header>
  );
}