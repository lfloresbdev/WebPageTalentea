import { IoIosArrowDropright } from "react-icons/io";
import estrella from '../../../assets/images/IconoEstrellaTransparente.png'
import eventoTalentea from '../../../assets/images/EventoTalentea.jpg'

function Inicio() {
  return (
    <section
      id="inicio"
      className="scroll-mt-20 px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="w-full max-w-xl">
          <div className="animate-fade-in">
            <h2 className="relative font-display text-sky-700 text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.08]">
              CONECTAMOS
              <img
                src={estrella}
                alt="Estrella"
                className="absolute right-1 top-1 size-10 animate-[spin_8s_linear_infinite] sm:size-12"
              />
              <br />
              <span className="text-pink-500">TALENTO CON</span>
              <br />
              OPORTUNIDADES
            </h2>
          </div>

          <div className="animate-fade-in [--animate-delay:200ms] mt-6 text-left">
            <p className="max-w-[48ch] text-base font-light leading-relaxed text-sky-700 sm:text-lg lg:text-xl">
              Conectamos talento con oportunidades que transforman personas, fortalecen equipos e impulsan organizaciones.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-start gap-3 animate-slide-up [--animate-delay:400ms]">
            <a href="#vacantes" className="group flex min-h-12 items-center justify-center rounded border-2 border-pink-500 bg-pink-500 px-4 py-2 font-bold text-white transition-[transform,background-color,border-color] duration-150 hover:border-pink-600 hover:bg-pink-600 active:scale-[0.97] sm:px-5 sm:py-3">
              Ver Vacantes
              <IoIosArrowDropright className="size-9 pl-1.5 text-white sm:size-10"/>
            </a>

            <a href="#landing" className="group flex min-h-12 items-center justify-center rounded border-2 border-sky-700 bg-white px-4 py-2 font-bold text-sky-700 transition-[transform,background-color,border-color,color] duration-150 hover:bg-sky-700 hover:text-white active:scale-[0.97] sm:px-5 sm:py-3">
              Postula Ahora
              <IoIosArrowDropright className="size-9 pl-1.5 text-sky-700 group-hover:text-white sm:size-10"/>
            </a>
          </div>
        </div>

        <div className="relative hidden min-h-[28rem] items-center justify-center lg:flex">
          {/* Floating stat accent */}
          <div className="absolute -left-4 top-10 z-20 rounded-2xl bg-white/95 px-4 py-3 shadow-xl backdrop-blur-sm ring-1 ring-black/5">
            <p className="text-xs font-semibold uppercase tracking-widest text-pink-500">Talento conectado</p>
            <p className="mt-0.5 text-2xl font-black text-sky-700">+200</p>
            <p className="text-xs text-neutral-400">candidatos este año</p>
          </div>

          <div className="group relative h-[clamp(26rem,38vw,34rem)] w-full max-w-sm overflow-hidden rounded-3xl shadow-[0_32px_64px_-12px_rgba(3,105,161,0.35)] ring-1 ring-white/10">
            <img
              src={eventoTalentea}
              alt="Evento Talentea — talento conectado"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Cinematic dual-tone gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-sky-950/80 via-sky-950/20 to-pink-950/10" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-pink-500/90 px-3 py-1 backdrop-blur-sm">
                <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                <span className="text-xs font-bold uppercase tracking-wider text-white">Talento Real</span>
              </div>
              <p className="text-sm font-medium text-sky-100/90">Evento de conexión Talentea</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Inicio;
