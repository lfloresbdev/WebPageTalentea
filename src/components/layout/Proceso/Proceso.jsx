import { useState } from "react";
import SectionLabel from "../../ui/SectionLabel";

const pasos = [
  {
    num: "01",
    titulo: "Diagnóstico",
    descripcion: "Entendemos el perfil que busca la empresa: habilidades técnicas, cultura organizacional y expectativas del rol. Con este mapeo, diseñamos la estrategia de búsqueda ideal.",
    items: ["Reunión de briefing con el cliente", "Definición del perfil y competencias clave", "Estrategia de atracción personalizada"],
  },
  {
    num: "02",
    titulo: "Búsqueda y Atracción",
    descripcion: "Activamos nuestra red de talentos y canales especializados para llegar a los candidatos más calificados, incluyendo perfiles pasivos que no están buscando activamente.",
    items: ["Publicación en plataformas estratégicas", "Búsqueda activa en bases de datos propias", "Contacto directo con talentos de alto potencial"],
  },
  {
    num: "03",
    titulo: "Evaluación",
    descripcion: "Cada candidato pasa por un proceso riguroso de evaluación técnica y por competencias, asegurando que solo los mejores perfiles lleguen a la empresa.",
    items: ["Entrevistas de competencias", "Evaluaciones técnicas y psicométricas", "Verificación de referencias laborales"],
  },
  {
    num: "04",
    titulo: "Onboarding y Seguimiento",
    descripcion: "Acompañamos la incorporación del talento y realizamos seguimiento post-ingreso para garantizar una integración exitosa y duradera.",
    items: ["Acompañamiento en el proceso de ingreso", "Check-in a los 30, 60 y 90 días", "Garantía de reposición si fuera necesario"],
  },
];

function Proceso() {
  const [activo, setActivo] = useState(0);

  return (
    <section className="w-full px-4 sm:px-8 xl:px-24 py-12 scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        <SectionLabel color="sky" className="mb-2">PROCESO</SectionLabel>
        <h2 className="text-2xl md:text-3xl font-bold text-sky-700 mb-8 mt-1">
          Cómo <span className="text-pink-500">trabajamos</span>
        </h2>

        {/* Desktop layout */}
        <div className="hidden lg:grid grid-cols-[1fr_1.6fr] gap-10 items-start">
          <nav className="flex flex-col gap-1">
            {pasos.map((p, i) => (
              <button
                key={p.num}
                onClick={() => setActivo(i)}
                className={`text-left px-4 py-4 rounded-lg transition-all duration-200 group border-l-4 ${
                  activo === i
                    ? "border-pink-500 bg-sky-50"
                    : "border-transparent hover:border-sky-200 hover:bg-sky-50/50"
                }`}
              >
                <span className={`block font-impact text-3xl leading-none mb-0.5 transition-colors ${activo === i ? "text-pink-500" : "text-sky-200 group-hover:text-sky-300"}`}>
                  {p.num}
                </span>
                <span className={`font-bold text-sm ${activo === i ? "text-sky-700" : "text-neutral-500"}`}>
                  {p.titulo}
                </span>
              </button>
            ))}
          </nav>

          <div
            key={activo}
            className="bg-sky-50 rounded-xl p-7"
            style={{ animation: "reveal-up 0.3s var(--ease-out) both" }}
          >
            <span className="font-impact text-6xl text-pink-500 leading-none block mb-2">
              {pasos[activo].num}
            </span>
            <h3 className="text-xl font-bold text-sky-700 mb-3">{pasos[activo].titulo}</h3>
            <p className="text-neutral-600 leading-relaxed mb-4">{pasos[activo].descripcion}</p>
            <ul className="flex flex-col gap-2">
              {pasos[activo].items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-neutral-600">
                  <span className="text-pink-500 font-bold shrink-0 mt-0.5">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile layout — accordion */}
        <div className="flex flex-col gap-2 lg:hidden">
          {pasos.map((p, i) => (
            <details
              key={p.num}
              open={i === 0}
              className="group border border-sky-100 rounded-xl overflow-hidden"
              onToggle={(e) => { if (e.target.open) setActivo(i); }}
            >
              <summary className="flex items-center gap-4 px-5 py-4 cursor-pointer select-none list-none bg-white group-open:bg-sky-50 transition-colors">
                <span className="font-impact text-3xl text-pink-500 leading-none w-10">{p.num}</span>
                <span className="font-bold text-sky-700 flex-1">{p.titulo}</span>
                <span className="text-sky-400 group-open:rotate-90 transition-transform text-lg">›</span>
              </summary>
              <div className="px-5 pb-5 bg-sky-50">
                <p className="text-neutral-600 text-sm leading-relaxed mb-3">{p.descripcion}</p>
                <ul className="flex flex-col gap-1.5">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-neutral-600">
                      <span className="text-pink-500 font-bold shrink-0">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Proceso;
