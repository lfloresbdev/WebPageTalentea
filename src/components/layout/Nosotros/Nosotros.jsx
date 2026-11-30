import { FaCheckCircle } from "react-icons/fa";
import { IoIosArrowDropright } from "react-icons/io";
import equipoTalentea from '../../../assets/images/EquipoTalentea.jpg'

function Nosotros() {
  return (
    <main id="nosotros" className="cuerpo-nosotros w-full scroll-mt-20 px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="contenido-izquierdo">
          <h2 className="mb-6 text-2xl font-bold text-sky-700 sm:text-3xl lg:text-4xl">
            <a className="underline decoration-sky-700 decoration-4 underline-offset-8">¿Por qué</a> elegir trabajar con <span className="text-pink-500">Talentea?</span>
          </h2>

          <ul className="mb-7 mt-6 space-y-4 text-base text-sky-700 sm:text-lg">
            <li className="flex items-start gap-3">
              <FaCheckCircle className="mt-1 size-6 shrink-0 text-pink-500 sm:size-7" />
              <span>Acceso a oportunidades en empresas líderes</span>
            </li>
            <li className="flex items-start gap-3">
              <FaCheckCircle className="mt-1 size-6 shrink-0 text-pink-500 sm:size-7" />
              <span>Acompañamiento en cada parte del proceso</span>
            </li>
            <li className="flex items-start gap-3">
              <FaCheckCircle className="mt-1 size-6 shrink-0 text-pink-500 sm:size-7" />
              <span>Desarrollo profesional y crecimiento constante</span>
            </li>
            <li className="flex items-start gap-3">
              <FaCheckCircle className="mt-1 size-6 shrink-0 text-pink-500 sm:size-7" />
              <span>Ambiente laboral basado en el respeto y la colaboración</span>
            </li>
          </ul>

          <p className="mb-6">
            <a
              href="#landing"
              className="inline-block text-base font-semibold text-pink-500 transition-all duration-300 hover:text-pink-600 hover:underline sm:text-lg"
            >
              ¿Listo para el próximo paso? Postula aquí →
            </a>
          </p>

          <a href="#testimonios" className="boton-nosotros group flex min-h-12 w-full items-center justify-center rounded border-2 border-pink-500 bg-pink-500 px-4 font-bold text-white transition-[transform,background-color,border-color] duration-150 hover:bg-pink-600 active:scale-[0.97] sm:w-60">
            Conocenos más
            <IoIosArrowDropright className="size-10 pl-3 text-white"/>
          </a>
        </div>

        <div className="contenido-derecho w-full max-w-lg justify-self-center">
          <div className="group relative overflow-hidden rounded-2xl shadow-[0_24px_48px_-8px_rgba(3,105,161,0.3)] ring-1 ring-sky-200/40" style={{aspectRatio: '3/4'}}>
            <img
              src={equipoTalentea}
              alt="Equipo Talentea"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sky-950/75 via-sky-950/15 to-transparent" />
            {/* Floating accent top-right */}
            <div className="absolute right-4 top-4 rounded-xl bg-pink-500/90 px-3 py-2 text-center backdrop-blur-sm">
              <p className="text-lg font-black leading-none text-white">3</p>
              <p className="text-[9px] font-semibold uppercase tracking-wide text-pink-100">Fundadores</p>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-pink-300">Nuestro equipo</p>
              <p className="mt-1 text-lg font-bold text-white">El talento detrás de Talentea</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Nosotros;

