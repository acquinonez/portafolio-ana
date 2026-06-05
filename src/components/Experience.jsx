import { Briefcase, Rocket } from "lucide-react";

function Experience() {
const timeline = [
{
year: "2017 - 2020",
title: "Analista de Soporte",
description:
"Gestión de incidentes, soporte funcional y acompañamiento a usuarios en plataformas empresariales.",
},
{
year: "2020 - 2021",
title: "PMO",
description:
"Seguimiento de proyectos, control de actividades y coordinación entre áreas.",
},
{
year: "2021 - 2022",
title: "Analista de Soporte Especializada",
description:
"Atención de casos críticos, análisis funcional avanzado y mejora de procesos.",
},
{
year: "2022 - 2024",
title: "QA Analyst",
description:
"Diseño y ejecución de pruebas, validación de requerimientos y gestión de defectos.",
},
{
year: "2024 - Actualidad",
title: "QA Lead",
description:
"Liderazgo de calidad, estrategia QA, mejora continua y acompañamiento de equipos.",
},
];

return ( <section
   id="experience"
   className="bg-slate-950 py-24 px-6 text-white"
 > <div className="max-w-6xl mx-auto">

    <div className="text-center mb-20">
      <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm font-semibold">
        Mi Trayectoria Profesional
      </p>

      <h2 className="text-4xl md:text-5xl font-bold mt-4">
        Evolución en Tecnología y Calidad
      </h2>

      <p className="text-slate-400 mt-6 max-w-3xl mx-auto">
        Más de 7 años construyendo experiencia en tecnología,
        evolucionando desde soporte especializado hasta el liderazgo
        estratégico de calidad de software.
      </p>
    </div>

    <div className="relative">

      <div className="hidden md:block absolute left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-cyan-500 via-cyan-400 to-cyan-500 -translate-x-1/2 z-0"></div>

      {timeline.map((item, index) => (
        <div
          key={index}
          className={`relative flex items-center mb-16 ${
            index % 2 === 0
              ? "md:flex-row"
              : "md:flex-row-reverse"
          }`}
        >
          <div className="w-full md:w-1/2 px-4">

            <div
              className="
                bg-slate-900/70
                backdrop-blur-sm
                border border-slate-800
                rounded-2xl
                p-6
                hover:border-cyan-500/50
                hover:shadow-[0_0_25px_rgba(34,211,238,0.15)]
                transition-all
                duration-300
              "
            >
              <span className="text-cyan-400 text-sm font-semibold">
                {item.year}
              </span>

              <h3 className="text-2xl font-bold mt-2 flex items-center gap-2">
                <Briefcase size={20} />
                {item.title}
              </h3>

              <p className="text-slate-400 mt-3">
                {item.description}
              </p>
            </div>
          </div>

          <div
            className="
              hidden md:flex
              absolute
              left-1/2
              -translate-x-1/2
              items-center
              justify-center
            "
          >
            <div
              className="
                w-5
                h-5
                rounded-full
                bg-cyan-400
                border-4
                border-slate-950
                shadow-[0_0_20px_rgba(34,211,238,0.8)]
              "
            />
          </div>

          <div className="hidden md:block w-1/2"></div>
        </div>
      ))}

      </div>

      <div className="flex justify-center mt-24">
        <div
          className="
            max-w-xl
            rounded-2xl
            border
            border-cyan-500/30
            bg-gradient-to-r
            from-cyan-500/10
            to-blue-500/10
            p-8
            text-center
            shadow-[0_0_30px_rgba(34,211,238,0.12)]
          "
        >
          <Rocket
            className="mx-auto mb-4 text-cyan-400"
            size={32}
          />

          <p className="text-cyan-400 font-semibold">
            Próximo Objetivo
          </p>

          <h3 className="text-3xl font-bold mt-2">
            Quality Engineering & AI
          </h3>

          <p className="text-slate-400 mt-4">
            Fortalecer automatización, integración continua,
            inteligencia artificial aplicada al QA y prácticas
            modernas de Quality Engineering.
          </p>
        </div>
    </div>
  </div>
</section>
);
}

export default Experience;
