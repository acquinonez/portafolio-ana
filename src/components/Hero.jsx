import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-[85vh] flex items-center bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-6 w-full">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >

          <span className="text-cyan-400 font-medium tracking-widest uppercase">
            QA Lead · Quality Assurance Engineer
          </span>

          <h1 className="text-5xl md:text-7xl font-bold mt-4 leading-tight">
            Construyendo software de calidad con visión estratégica.
          </h1>

          <p className="text-slate-300 text-lg mt-8 leading-relaxed max-w-3xl">
            Soy Ana Quiñonez, profesional especializada en Quality Assurance,
            liderazgo de equipos, pruebas funcionales, análisis de requisitos,
            gestión de defectos y mejora continua. Mi objetivo es garantizar
            experiencias confiables para los usuarios y aportar valor a través
            de procesos de calidad eficientes.
          </p>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-10">

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <h3 className="text-2xl font-bold text-cyan-400">+5</h3>
              <p className="text-sm text-slate-300">
                Años en Calidad de Software
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <h3 className="text-2xl font-bold text-cyan-400">+7</h3>
              <p className="text-sm text-slate-300">
                Años en Tecnología
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <h3 className="text-2xl font-bold text-cyan-400">+8</h3>
              <p className="text-sm text-slate-300">
                Proyectos Participados
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <h3 className="text-2xl font-bold text-cyan-400">+1000</h3>
              <p className="text-sm text-slate-300">
                Escenarios Diseñados
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <h3 className="text-2xl font-bold text-cyan-400">+1000</h3>
              <p className="text-sm text-slate-300">
                Defectos Gestionados
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <h3 className="text-2xl font-bold text-cyan-400">+4</h3>
              <p className="text-sm text-slate-300">
                Equipos Acompañados
              </p>
            </div>

          </div>

          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href="https://linkedin.com/in/ana-cristina-qui%C3%B1onez-388450218"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold transition"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/acquinonez"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-lg border border-slate-700 hover:border-cyan-400 transition"
            >
              GitHub
            </a>

          </div>

        </motion.div>

      </div>

    </section>
  );
}