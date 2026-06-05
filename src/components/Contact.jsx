export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-slate-950"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <span className="text-cyan-400 uppercase tracking-[0.3em] text-sm font-semibold">
            Contacto
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-white">
            Hablemos
          </h2>

          <p className="mt-6 text-slate-400 max-w-3xl mx-auto">
            Estoy abierta a nuevas oportunidades,
            proyectos tecnológicos y posiciones relacionadas
            con Quality Assurance, liderazgo QA y automatización.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {/* Email */}
          <a
            href="mailto:ccaicedo2828@gmail.com"
            className="
              bg-slate-900
              border
              border-slate-800
              rounded-2xl
              p-8
              text-center
              hover:border-cyan-500/40
              hover:shadow-[0_0_25px_rgba(34,211,238,0.12)]
              transition-all
              duration-300
            "
          >
            <div className="text-5xl mb-4">📧</div>

            <h3 className="text-xl font-semibold text-white mb-2">
              Correo
            </h3>

            <p className="text-slate-400">
              E-mail para contacto directo
            </p>
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/tuperfilhttps://linkedin.com/in/ana-cristina-qui%C3%B1onez-388450218"
            target="_blank"
            rel="noreferrer"
            className="
              bg-slate-900
              border
              border-slate-800
              rounded-2xl
              p-8
              text-center
              hover:border-cyan-500/40
              hover:shadow-[0_0_25px_rgba(34,211,238,0.12)]
              transition-all
              duration-300
            "
          >
            <div className="text-5xl mb-4">💼</div>

            <h3 className="text-xl font-semibold text-white mb-2">
              LinkedIn
            </h3>

            <p className="text-slate-400">
              Ver perfil profesional
            </p>
          </a>

          {/* CV */}
          <a
            href="/HV_Ana Quinonez.pdf"
            target="_blank"
            rel="noreferrer"
            className="
              bg-slate-900
              border
              border-slate-800
              rounded-2xl
              p-8
              text-center
              hover:border-cyan-500/40
              hover:shadow-[0_0_25px_rgba(34,211,238,0.12)]
              transition-all
              duration-300
            "
          >
            <div className="text-5xl mb-4">📄</div>

            <h3 className="text-xl font-semibold text-white mb-2">
              Curriculum Ana Quiñonez
            </h3>

            <p className="text-slate-400">
              Descargar CV
            </p>
          </a>

        </div>
      </div>
    </section>
  );
}