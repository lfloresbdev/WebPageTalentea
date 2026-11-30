import { Card } from "@/components/ui/card";
import { HiArrowNarrowRight } from "react-icons/hi";
import { IoMdMegaphone } from "react-icons/io";
import { FaUserTie } from "react-icons/fa";
import { FaHandHoldingDollar } from "react-icons/fa6";
import { LiaUserAstronautSolid } from "react-icons/lia";

function Vacantes() {
  return (
    <main id="vacantes" className="cuerpo-vacantes w-full scroll-mt-20 px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <div className="encabezado-vacantes mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-2xl font-bold text-sky-700 sm:text-3xl">Explora nuestras áreas</h2>
          <a className="flex min-h-11 items-center gap-1.5 text-base font-semibold text-sky-700" href="#">
            Ver todas las áreas <HiArrowNarrowRight className="size-6 text-sky-700"/>
          </a>
        </div>

        <div className="cards-vacantes grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <Card className="group flex h-full min-w-0 w-full flex-col items-center rounded-lg bg-gray-50/60 p-5 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-[0.98]">
            <IoMdMegaphone className="mb-3 size-16 text-sky-700 transition-transform duration-300 group-hover:scale-105"/>
            <h3 className="text-lg font-bold text-pink-500 transition-colors duration-300 group-hover:text-pink-400">Practicante de Marketing</h3>
            <p className="mt-2 w-full text-sm leading-relaxed text-neutral-600 sm:text-base">Estrategas, creativos y analistas que hacen crecer marcas</p>
            <a href="#landing" className="mt-auto flex min-h-11 items-center pt-3 text-base font-bold text-pink-500 transition-colors duration-300 hover:text-pink-600">
              Postular <HiArrowNarrowRight className="ml-1 size-5 transition-transform duration-300 group-hover:animate-arrow-slide"/>
            </a>
          </Card>

          <Card className="group flex h-full min-w-0 w-full flex-col items-center rounded-lg bg-gray-50/60 p-5 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-[0.98]">
            <FaUserTie className="mb-3 size-16 text-sky-700 transition-transform duration-300 group-hover:scale-105"/>
            <h3 className="text-lg font-bold text-pink-500 transition-colors duration-300 group-hover:text-pink-400">Practicante de Administración</h3>
            <p className="mt-2 w-full text-sm leading-relaxed text-neutral-600 sm:text-base">Talento organizado que asegura el buen funcionamiento</p>
            <a href="#landing" className="mt-auto flex min-h-11 items-center pt-3 text-base font-bold text-pink-500 transition-colors duration-300 hover:text-pink-600">
              Postular <HiArrowNarrowRight className="ml-1 size-5 transition-transform duration-300 group-hover:animate-arrow-slide"/>
            </a>
          </Card>

          <Card className="group flex h-full min-w-0 w-full flex-col items-center rounded-lg bg-gray-50/60 p-5 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-[0.98]">
            <FaHandHoldingDollar className="mb-3 size-16 text-sky-700 transition-transform duration-300 group-hover:scale-105"/>
            <h3 className="w-full text-lg font-bold text-pink-500 transition-colors duration-300 group-hover:text-pink-400">Área de Cobranzas</h3>
            <p className="mt-2 w-full text-sm leading-relaxed text-neutral-600 sm:text-base">Personas enfocadas en resultados y gestión efectiva</p>
            <a href="#landing" className="mt-auto flex min-h-11 items-center pt-3 text-base font-bold text-pink-500 transition-colors duration-300 hover:text-pink-600">
              Postular <HiArrowNarrowRight className="ml-1 size-5 transition-transform duration-300 group-hover:animate-arrow-slide"/>
            </a>
          </Card>

          <Card className="group flex h-full min-w-0 w-full flex-col items-center rounded-lg bg-gray-50/60 p-5 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-[0.98]">
            <LiaUserAstronautSolid className="mb-3 size-16 text-sky-700 transition-transform duration-300 group-hover:scale-105"/>
            <h3 className="w-full text-lg font-bold text-pink-500 transition-colors duration-300 group-hover:text-pink-400">Área de Supervisión</h3>
            <p className="mt-2 w-full text-sm leading-relaxed text-neutral-600 sm:text-base">Líderes que guían equipos hacia el logro de objetivos</p>
            <a href="#landing" className="mt-auto flex min-h-11 items-center pt-3 text-base font-bold text-pink-500 transition-colors duration-300 hover:text-pink-600">
              Postular <HiArrowNarrowRight className="ml-1 size-5 transition-transform duration-300 group-hover:animate-arrow-slide"/>
            </a>
          </Card>
        </div>
      </div>
    </main>
  );
}

export default Vacantes;

