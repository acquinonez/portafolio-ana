import { motion } from "framer-motion";

export default function Projects() {
const projects = [
{
title: "Plataforma ITSM",
role: "QA Lead",
description:
"Lideré la estrategia de pruebas funcionales y de regresión, garantizando la calidad de nuevas funcionalidades y coordinando actividades entre QA, desarrollo y negocio.",
skills: [
"Testing Funcional",
"Gestión de Defectos",
"Jira",
"QA Strategy",
],
},
{
title: "Automatización con Playwright",
role: "QA Engineer",
description:
"Diseño y ejecución de pruebas automatizadas para flujos críticos, validando autenticación, navegación, formularios y comportamiento de la aplicación.",
skills: [
"Playwright",
"Automatización",
"E2E Testing",
"CI/CD",
],
},
{
title: "Testing de APIs",
role: "QA Analyst",
description:
"Validación de servicios REST mediante pruebas funcionales, manejo de colecciones, verificación de respuestas y pruebas de integración.",
skills: [
"Postman",
"API Testing",
"JSON",
"Validación de Contratos",
],
},
{
title: "Gestión de Calidad y Mejora Continua",
role: "QA Lead",
description:
"Implementación de prácticas Shift-Left Testing, fortalecimiento de procesos QA y acompañamiento a equipos multidisciplinarios para mejorar la calidad del software.",
skills: [
"Shift Left",
"Scrum",
"Liderazgo",
"Mejora Continua",
],
},
];

return ( <section
   id="projects"
   className="py-24 bg-slate-950"
 > <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-16">
      <span className="text-cyan-400 uppercase tracking-[0.3em] text-sm font-semibold">
        Proyectos Destacados
      </span>

      <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
        Experiencias que han fortalecido mi perfil QA
      </h2>

      <p className="text-slate-400 mt-6 max-w-3xl mx-auto">
        A lo largo de mi trayectoria he participado en iniciativas
        orientadas a garantizar la calidad del software, optimizar
        procesos y aportar valor estratégico a los equipos de desarrollo.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-8">

      {projects.map((project, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="
            bg-slate-900
            border
            border-slate-800
            rounded-2xl
            p-8
            hover:border-cyan-500/40
            hover:shadow-[0_0_25px_rgba(34,211,238,0.12)]
            transition-all
            duration-300
          "
        >
          <span className="text-cyan-400 text-sm font-semibold uppercase tracking-wider">
            {project.role}
          </span>

          <h3 className="text-2xl font-bold text-white mt-3 mb-4">
            {project.title}
          </h3>

          <p className="text-slate-400 leading-relaxed mb-6">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.skills.map((skill, i) => (
              <span
                key={i}
                className="
                  px-3
                  py-1
                  text-sm
                  rounded-full
                  bg-cyan-500/10
                  border
                  border-cyan-500/20
                  text-cyan-300
                "
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      ))}

    </div>
  </div>
</section>
);
}
