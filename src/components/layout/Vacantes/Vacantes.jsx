import { Card } from "@/components/ui/card";
import { HiArrowNarrowRight } from "react-icons/hi";
import { IoMdMegaphone } from "react-icons/io";
import { FaUserTie } from "react-icons/fa";
import { FaHandHoldingDollar } from "react-icons/fa6";
import { LiaUserAstronautSolid } from "react-icons/lia";

function Vacantes() {
  return (
    <main id="vacantes" className="cuerpo-vacantes px-4 sm:px-8 pt-8 xl:px-24 lg:min-h-[680px] mx-auto flex flex-col justify-start lg:pt-0 scroll-mt-38">

      <div className="encabezado-vacantes flex flex-col sm:flex-row justify-start items-start sm:items-center mb-4 sm:mb-11 ml-[clamp(2rem,14.323vw,17.1875rem)] gap-0 sm:gap-[clamp(8rem,25.417vw,30.5rem)] px-0 sm:px-8">
        
        <h2 className="text-2xl md:text-3xl font-bold text-sky-700"><a className="underline decoration-pink-500 decoration-3 underline-offset-10">Exp</a>lora nuestras áreas</h2>
        
        <a className="text-xl md:text-2xl font-semibold text-sky-700 flex gap-1.5 self-end sm:self-auto" href="#">
          Ver todas las áreas <HiArrowNarrowRight className="size-8 text-sky-700"/>
        </a>
        
      </div>

      <div className="cards-vacantes grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-[clamp(1.5rem,2.083vw,2.5rem)] sm:pt-5 max-w-[69.4375rem] translate-x-[clamp(0rem,23.828vw,19.0625rem)] min-[2000px]:max-[2300px]:translate-x-[819px]">

        <Card className="group bg-gray-50/35 text-white p-4 rounded-lg shadow-md w-full h-full sm:max-w-sm mx-auto text-center items-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl active:scale-[0.98]">
          <IoMdMegaphone className="size-35 text-sky-700 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6"/>
          <h3 className="text-xl lg:text-2xl font-bold text-pink-500 transition-colors duration-300 group-hover:text-pink-400">Practicante de Marketing</h3>
          <p className="text-base lg:text-xl text-neutral-600 w-full">Estrategas, creativos y analistas que hacen crecer marcas</p>
          <a href="#landing" className="text-pink-500 font-bold text-xl lg:text-2xl mt-4 hover:text-pink-600 hover:border-b-3 hover:border-pink-600 pb-0.5 transition-all duration-300 block">
              Postular <HiArrowNarrowRight className="inline-block size-6 lg:size-8 transition-transform duration-300 group-hover:animate-arrow-slide" />
            </a>
        </Card>

        <Card className="group bg-gray-50/35 text-white p-4 rounded-lg shadow-md w-full h-full sm:max-w-sm mx-auto text-center items-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl active:scale-[0.98]">
          <FaUserTie className="size-35 text-sky-700 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6"/>
          <h3 className="text-xl lg:text-2xl font-bold text-pink-500 transition-colors duration-300 group-hover:text-pink-400">Practicante de Administración</h3>
          <p className="text-base lg:text-xl text-neutral-600 w-full">Talento organizado que asegura el buen funcionamiento</p>
          <a href="#landing" className="text-pink-500 font-bold text-xl lg:text-2xl mt-4 hover:text-pink-600 hover:border-b-3 hover:border-pink-600 pb-0.5 transition-all duration-300 block">
              Postular <HiArrowNarrowRight className="inline-block size-6 lg:size-8 transition-transform duration-300 group-hover:animate-arrow-slide" />
            </a>
        </Card>

        <Card className="group bg-gray-50/35 text-white p-4 rounded-lg shadow-md w-full h-full sm:max-w-sm mx-auto text-center items-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl active:scale-[0.98]">
          <FaHandHoldingDollar className="size-35 text-sky-700 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6"/>
          <h3 className="text-xl lg:text-2xl font-bold text-pink-500 w-full transition-colors duration-300 group-hover:text-pink-400">Área de Cobranzas</h3>
          <p className="text-base lg:text-xl text-neutral-600 w-full">Personas enfocadas en resultados y gestión efectiva</p>
          <a href="#landing" className="text-pink-500 font-bold text-xl lg:text-2xl mt-4 hover:text-pink-600 hover:border-b-3 hover:border-pink-600 pb-0.5 transition-all duration-300 block">
              Postular <HiArrowNarrowRight className="inline-block size-6 lg:size-8 transition-transform duration-300 group-hover:animate-arrow-slide" />
            </a>
        </Card>

        <Card className="group bg-gray-50/35 text-white p-4 rounded-lg shadow-md w-full h-full sm:max-w-sm mx-auto text-center items-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl active:scale-[0.98]">
          <LiaUserAstronautSolid className="size-35 text-sky-700 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6"/>
          <h3 className="text-xl lg:text-2xl font-bold text-pink-500 w-full transition-colors duration-300 group-hover:text-pink-400">Área de Supervisión</h3>
          <p className="text-base lg:text-xl text-neutral-600 w-full">Líderes que guían equipos hacia el logro de objetivos</p>
          <a href="#landing" className="text-pink-500 font-bold text-xl lg:text-2xl mt-4 hover:text-pink-600 hover:border-b-3 hover:border-pink-600 pb-0.5 transition-all duration-300 block">
              Postular <HiArrowNarrowRight className="inline-block size-6 lg:size-8 transition-transform duration-300 group-hover:animate-arrow-slide" />
            </a>
        </Card>

      </div>

    </main>
  );
}

export default Vacantes;

