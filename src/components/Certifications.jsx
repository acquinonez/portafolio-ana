import { motion } from "framer-motion";

export default function Certifications() {
const certifications = [
{
title: "Scrum Fundamentals",
description:
"Conocimientos en metodologías ágiles, gestión de equipos y entrega continua de valor.",
},
{
title: "Testing de APIs",
description:
"Diseño y ejecución de pruebas sobre servicios REST utilizando Postman y validación de respuestas.",
},
{
title: "SQL & Bases de Datos",
description:
"Consultas, validación de datos y análisis de información para pruebas funcionales.",
},
{
title: "Playwright Automation",
description:
"Automatización de pruebas end-to-end para aplicaciones web modernas.",
},
{
title: "Quality Assurance",
description:
"Diseño de casos de prueba, gestión de defectos y aseguramiento de calidad de software.",
},
{
title: "Inteligencia Artificial aplicada a QA",
description:
"Uso de herramientas de IA para optimizar generación de escenarios, análisis y documentación.",
},
];

return ( <section id="certifications" className="py-24 bg-slate-950"> <div className="max-w-7xl mx-auto px-6">
    <div className="text-center mb-16">
      <span className="text-cyan-400 uppercase tracking-[0.3em] text-sm font-semibold">
        Formación Continua
      </span>

      <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
        Certificaciones y Aprendizaje
      </h2>

      <p className="text-slate-400 mt-6 max-w-3xl mx-auto">
        La mejora continua es parte fundamental de mi crecimiento
        profesional. Mantengo una formación constante en calidad,
        automatización, metodologías ágiles y nuevas tecnologías.
      </p>
    </div>

    <div className="grid md:grid-cols-3 gap-6">

      {certifications.map((cert, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="
            bg-slate-900
            border
            border-slate-800
            rounded-2xl
            p-6
            hover:border-cyan-500/40
            hover:shadow-[0_0_25px_rgba(34,211,238,0.12)]
            transition-all
          "
        >
          <h3 className="text-xl font-semibold text-white mb-3">
            {cert.title}
          </h3>

          <p className="text-slate-400 text-sm leading-relaxed">
            {cert.description}
          </p>
        </motion.div>
      ))}

    </div>
  </div>
</section>
);
}
