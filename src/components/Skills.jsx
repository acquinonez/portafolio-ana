import {
Bug,
Bot,
Database,
BriefcaseBusiness,
} from "lucide-react";

function SkillBar({ name, level }) {
return ( <div className="mb-5 group"> <div className="flex justify-between items-center mb-2"> <span className="text-slate-200 text-sm md:text-base">
{name} </span>

    <span className="text-cyan-400 text-xs opacity-0 group-hover:opacity-100 transition">
      {level}%
    </span>
  </div>

  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
    <div
      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
      style={{ width: `${level}%` }}
    />
  </div>
</div>
);
}

export default function Skills() {
const categories = [
{
title: "Calidad de Software",
icon: <Bug size={24} />,
skills: [
{ name: "Testing Funcional", level: 95 },
{ name: "Testing Exploratorio", level: 90 },
{ name: "Diseño de Casos", level: 95 },
{ name: "Gestión de Defectos", level: 95 },
{ name: "Shift-Left Testing", level: 80 },
],
},
{
title: "Automatización & APIs",
icon: <Bot size={24} />,
skills: [
{ name: "Playwright", level: 75 },
{ name: "Selenium", level: 70 },
{ name: "Cypress", level: 60 },
{ name: "Postman", level: 90 },
{ name: "Testing APIs", level: 85 },
],
},
{
title: "Datos & Cloud",
icon: <Database size={24} />,
skills: [
{ name: "SQL", level: 85 },
{ name: "MySQL", level: 80 },
{ name: "Análisis de Datos", level: 80 },
{ name: "AWS", level: 60 },
],
},
{
title: "Gestión & Liderazgo",
icon: <BriefcaseBusiness size={24} />,
skills: [
{ name: "Jira", level: 95 },
{ name: "Azure DevOps", level: 85 },
{ name: "GitHub", level: 75 },
{ name: "Scrum", level: 90 },
{ name: "Liderazgo QA", level: 90 },
],
},
];

return ( <section
   id="skills"
   className="py-24 border-t border-slate-800 bg-slate-950"
 > <div className="max-w-7xl mx-auto px-6">


    <div className="text-center mb-20">
      <span className="text-cyan-400 uppercase tracking-[0.3em] text-sm font-semibold">
        Stack QA & Tecnología
      </span>

      <h2 className="text-4xl md:text-5xl font-bold mt-4 text-white">
        Competencias Técnicas
      </h2>

      <p className="text-slate-400 max-w-3xl mx-auto mt-6">
        Herramientas, metodologías y tecnologías utilizadas para
        asegurar la calidad del software, optimizar procesos QA
        y evolucionar hacia Quality Engineering.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-8">

      {categories.map((category) => (
        <div
          key={category.title}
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
          <div className="flex items-center gap-3 mb-8">
            <div className="text-cyan-400">
              {category.icon}
            </div>

            <h3 className="text-xl font-semibold text-white">
              {category.title}
            </h3>
          </div>

          {category.skills.map((skill) => (
            <SkillBar
              key={skill.name}
              name={skill.name}
              level={skill.level}
            />
          ))}
        </div>
      ))}

    </div>

  </div>
</section>

);
}
