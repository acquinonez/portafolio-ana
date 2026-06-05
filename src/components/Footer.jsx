import { ArrowUp } from "lucide-react";

export default function Footer() {
const currentYear = new Date().getFullYear();

const scrollToTop = () => {
window.scrollTo({
top: 0,
behavior: "smooth",
});
};

return ( <footer className="bg-slate-950 border-t border-slate-800 py-12">

```
  <div className="max-w-7xl mx-auto px-6">

    <div className="flex flex-col md:flex-row justify-between items-center gap-8">

      <div>
        <h3 className="text-2xl font-bold text-white">
          Ana Quiñonez
        </h3>

        <p className="text-slate-400 mt-2">
          QA Lead | Quality Assurance Engineer
        </p>

        <p className="text-slate-500 text-sm mt-2">
          Construyendo experiencias de calidad a través
          de procesos, estrategia y mejora continua.
        </p>
      </div>

      <div className="flex gap-6 text-slate-400">

        <a
          href="https://linkedin.com/in/ana-cristina-qui%C3%B1onez-388450218"
          target="_blank"
          rel="noreferrer"
          className="hover:text-cyan-400 transition"
        >
          LinkedIn
        </a>

        <a
          href="https://github.com/acquinonez"
          target="_blank"
          rel="noreferrer"
          className="hover:text-cyan-400 transition"
        >
          GitHub
        </a>

        <a
          href="mailto:tucorreo@correo.com"
          className="hover:text-cyan-400 transition"
        >
          Email
        </a>

      </div>

      <button
        onClick={scrollToTop}
        className="
          p-3
          rounded-full
          bg-cyan-500
          hover:bg-cyan-400
          text-slate-950
          transition
        "
      >
        <ArrowUp size={20} />
      </button>

    </div>

    <div className="mt-10 pt-6 border-t border-slate-800 text-center">

      <p className="text-slate-500 text-sm">
        © {currentYear} Ana Quiñonez. Todos los derechos reservados.
      </p>

    </div>

  </div>

</footer>
);
}
