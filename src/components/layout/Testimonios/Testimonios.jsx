import { IoIosArrowDropright, IoIosArrowDown } from "react-icons/io";
import { FaUser } from "react-icons/fa";
import { UsarListaTestimonios } from "../../../hooks/UsarListaTestimonios";
import iconoTalentea from '../../../assets/images/IconoTransparenteTalentea.pe.png'

function Testimonios() {
  const { showAll, toggleShowAll, testimonios } = UsarListaTestimonios();

  return (
    <main id="testimonios" className="cuerpo-testimonio px-4 sm:px-8 mx-auto lg:min-h-[calc(100vh-116px)] mb-5 flex flex-col justify-start sm:pt-0 lg:pt-8 scroll-mt-30 snap-start">
      <div className="cabecera-de-testimonios pl-0 sm:pl-4 pr-4 lg:pr-0">
        <h2 className="text-xl md:text-3xl font-bold mb-8 text-sky-700 w-full"><a className="underline decoration-pink-500 decoration-3 underline-offset-15">Lo q</a>ue dicen nuestros <span className="text-pink-500">talentos</span></h2>
      </div>

      <div className="testimonios pt-4 sm:pt-10 mx-auto px-4 flex flex-wrap gap-9 items-center justify-center">
        {testimonios.slice(0, 2).map((t, i) => (
          <div
            key={t.id}
            className={`w-full max-w-lg lg:w-128.5 lg:h-50.25 flex flex-col sm:flex-row gap-3 animate-fade-in [--animate-delay:${i * 200}ms]`}
          >
            <div className="foto-testimonio flex justify-center sm:justify-start">
              <FaUser className="size-16 sm:size-30 text-sky-700" />
            </div>
            <div className="contenido-testimonio">
              <p className="text-neutral-600 text-left sm:text-justify">“{t.testimonio}”</p>
              <p className="text-sky-700 font-bold">{t.nombre}</p>
              <p className="text-neutral-600">{t.area}</p>
            </div>
          </div>
        ))}

        {showAll &&
          testimonios.slice(2).map((t, i) => (
            <div
              key={t.id}
              className={`w-full max-w-lg lg:w-128.5 lg:h-50.25 flex flex-col sm:flex-row gap-3 animate-fade-in [--animate-delay:${i * 200}ms]`}
            >
              <div className="foto-testimonio flex justify-center sm:justify-start">
                <FaUser className="size-16 sm:size-30 text-sky-700" />
              </div>
              <div className="contenido-testimonio">
                <p className="text-neutral-600 text-left sm:text-justify">“{t.testimonio}”</p>
                <p className="text-sky-700 font-bold">{t.nombre}</p>
                <p className="text-neutral-600">{t.area}</p>
              </div>
            </div>
          ))}

        <button
          onClick={toggleShowAll}
          className="w-full text-sky-700 mt-2 sm:mt-4 lg:-mt-35 font-bold cursor-pointer hover:text-pink-500 transition-colors flex items-center justify-center gap-2"
        >
          {showAll ? "Ver menos testimonios" : "Ver más testimonios"}
          <IoIosArrowDown className={`size-6 transition-transform duration-300 ${showAll ? "rotate-180" : ""}`} />
        </button>
      </div>

      <div className="footer-testimonios mx-auto px-4 flex flex-col items-center sm:flex-row relative justify-center gap-4 sm:gap-10 mt-8 sm:mt-0">
        <div className="bg-sky-700 w-full max-w-2xl lg:w-176.5 lg:h-59 rounded-lg p-6 relative">
          <div className="sm:hidden absolute top-4 right-1 size-16 z-10">
            <img src={iconoTalentea} alt="Icono Talentea" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-white font-bold text-xl lg:text-3xl w-full lg:w-87 mb-3">¿Listos para su próximo desafío profesional?</h1>
          <p className="text-white font-light text-sm w-full lg:w-74 mb-3">Postula ahora y da el siguiente paso a tu carrera o experiencia laboral</p>
          <a href="#landing" className="w-full sm:w-auto lg:w-48.5 group px-4 rounded font-bold bg-white border-2 border-sky-700 text-sky-700 hover:bg-sky-700 hover:text-white flex items-center justify-center whitespace-nowrap">
            Postula Ahora
            <IoIosArrowDropright className="pl-3 size-12 text-sky-700 group-hover:text-white" />
          </a>
        </div>
        <div className="hidden sm:block size-40 lg:size-50 relative sm:-ml-10 lg:-ml-60 z-10">
          <img src={iconoTalentea} alt="Icono Talentea" className="w-full h-full object-contain" />
        </div>
      </div>
    </main>
  );
}

export default Testimonios;
