import { useState, useCallback, useEffect } from "react";
import { IoIosArrowBack, IoIosArrowForward, IoIosArrowDropright } from "react-icons/io";
import testimonios from "../../../config/testimonios";
import iconoTalentea from '../../../assets/images/IconoTransparenteTalentea.pe.png'

const BASE_WIDTH = 9; // rem, coincide con w-36
const GAP = 0.625; // rem, coincide con gap-2.5

const expandedWidth = (pageLength) =>
  `calc(100% - ${(pageLength - 1) * BASE_WIDTH}rem - ${(pageLength - 1) * GAP}rem)`;

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isDesktop;
}

function Testimonios() {
  const isDesktop = useIsDesktop();
  const cardsPerPage = isDesktop ? 4 : 1;

  const [currentPage, setCurrentPage] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [prevPageIdx, setPrevPageIdx] = useState(0);

  const [prevIsDesktop, setPrevIsDesktop] = useState(isDesktop);
  if (prevIsDesktop !== isDesktop) {
    setPrevIsDesktop(isDesktop);
    setCurrentPage(0);
    setTransitioning(false);
  }

  const pages = [];
  for (let i = 0; i < testimonios.length; i += cardsPerPage) {
    pages.push(testimonios.slice(i, i + cardsPerPage));
  }
  const totalPages = pages.length;

  const prevPage = useCallback(() => {
    if (transitioning) return;
    setPrevPageIdx(currentPage);
    setTransitioning(true);
    setCurrentPage((p) => Math.max(0, p - 1));
  }, [transitioning, currentPage]);

  const nextPage = useCallback(() => {
    if (transitioning) return;
    setPrevPageIdx(currentPage);
    setTransitioning(true);
    setCurrentPage((p) => Math.min(totalPages - 1, p + 1));
  }, [transitioning, currentPage, totalPages]);

  const goToPage = useCallback((page) => {
    if (transitioning || page === currentPage) return;
    setPrevPageIdx(currentPage);
    setTransitioning(true);
    setCurrentPage(page);
  }, [transitioning, currentPage]);

  const getInitials = (name) => {
    return name.split(" ").map((n) => n[0]).join("").slice(0, 2);
  };

  const renderedPages = pages.map((page, pageIdx) => {
    const isVisible = pageIdx === currentPage || (transitioning && pageIdx === prevPageIdx);
    return (
      <div
        key={pageIdx}
        className="min-w-full flex-shrink-0 flex justify-center"
        style={{
          visibility: isVisible ? 'visible' : 'hidden',
          pointerEvents: isVisible ? 'auto' : 'none',
        }}
      >
        {isDesktop ? (
          <div className="flex gap-2.5 overflow-hidden w-full justify-center">
            {page.map((t) => (
              <div
                key={t.id}
                className="group h-[27rem] w-36 flex-shrink-0 hover:w-[var(--expanded-w)] hover:max-w-[36rem] relative cursor-pointer transition-[width] duration-300 ease-in-out"
                style={{ "--expanded-w": expandedWidth(page.length) }}
              >
                <div className="absolute inset-0 rounded-xl overflow-hidden bg-gradient-to-br from-sky-400 to-sky-700">
                  <div className="absolute inset-0 flex items-center justify-center opacity-100 group-hover:opacity-0 transition-opacity duration-200">
                    <span className="text-2xl font-bold text-white/80 select-none">
                      {getInitials(t.nombre)}
                    </span>
                  </div>

                  <div className="absolute inset-0 flex flex-col items-center justify-center px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-100">
                    <p className="text-white font-bold text-sm text-center">{t.nombre}</p>
                    <p className="text-pink-300 text-xs text-center mt-0.5">{t.area}</p>
                    <p className="text-white/90 text-xs italic text-center mt-2 leading-relaxed line-clamp-4">&ldquo;{t.testimonio}&rdquo;</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex w-full justify-center">
            {page.map((t) => (
              <div
                key={t.id}
                className="w-full max-w-[330px] sm:max-w-sm h-96 rounded-xl overflow-hidden bg-gradient-to-br from-sky-400 to-sky-700 flex flex-col items-center justify-center px-6 text-center"
              >
                <span className="text-2xl font-bold text-white/80 mb-2">
                  {getInitials(t.nombre)}
                </span>
                <p className="text-white font-bold text-lg">{t.nombre}</p>
                <p className="text-pink-300 text-sm mt-0.5">{t.area}</p>
                <p className="text-white/90 text-sm italic mt-3 leading-relaxed">&ldquo;{t.testimonio}&rdquo;</p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  });

  return (
    <main id="testimonios" className="cuerpo-testimonio px-4 sm:px-8 lg:min-h-[780px] flex flex-col justify-start sm:pt-0 scroll-mt-35 xl:px-24">
      <div className="cabecera-de-testimonios pl-4 pr-4 lg:pl-0 lg:pr-0 lg:ml-25.5">
        <h2 className="text-xl md:text-3xl font-bold mb-4 text-sky-700 w-full xl:translate-x-[clamp(0rem,14.688vw,11.75rem)]"><a className="underline decoration-pink-500 decoration-3 underline-offset-15">Lo q</a>ue dicen nuestros <span className="text-pink-500">talentos</span></h2>
      </div>

      <div className="relative mx-auto w-full max-w-[69.375rem] px-0 sm:px-10 lg:px-16">
        {currentPage > 0 && (
          <button
            onClick={prevPage}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-sky-700 text-sky-700 hover:text-white rounded-full size-10 flex items-center justify-center shadow-md transition-colors"
            aria-label="Anterior"
          >
            <IoIosArrowBack className="size-5" />
          </button>
        )}

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentPage * 100}%)` }}
            onTransitionEnd={() => setTransitioning(false)}
          >
            {renderedPages}
          </div>
        </div>

        {currentPage < totalPages - 1 && (
          <button
            onClick={nextPage}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-sky-700 text-sky-700 hover:text-white rounded-full size-10 flex items-center justify-center shadow-md transition-colors"
            aria-label="Siguiente"
          >
            <IoIosArrowForward className="size-5" />
          </button>
        )}
      </div>

      <div className="flex gap-2 justify-center mt-4">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => goToPage(i)}
            className={`size-2.5 rounded-full transition-all ${
              i === currentPage
                ? "bg-sky-700 scale-125"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Ir a página ${i + 1}`}
          />
        ))}
      </div>

      <div className="footer-testimonios mx-auto px-4 flex flex-col items-center sm:flex-row relative justify-center gap-4 sm:gap-10 mt-8 sm:mt-8">
        <div className="bg-sky-700 w-full max-w-2xl lg:w-176.5 lg:h-59 rounded-lg p-6 relative">
          <div className="sm:hidden absolute top-4 right-1 size-16 z-10">
            <img src={iconoTalentea} alt="Icono Talentea" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-white font-bold text-xl lg:text-3xl w-full lg:w-87 mb-3 pr-14 sm:pr-0">¿Listos para su próximo desafío profesional?</h1>
          <p className="text-white font-light text-sm w-full lg:w-74 mb-3 pr-14 sm:pr-0">Postula ahora y da el siguiente paso a tu carrera o experiencia laboral</p>
          <a href="#landing" className="w-full sm:w-auto lg:w-48.5 group px-4 rounded font-bold bg-white border-2 border-sky-700 text-sky-700 hover:bg-sky-700 hover:text-white flex items-center justify-center whitespace-nowrap">
            Postula Ahora
            <IoIosArrowDropright className="pl-3 size-12 text-sky-700 group-hover:text-white" />
          </a>
        </div>
        <div className="hidden sm:block size-44 lg:size-56 relative sm:-ml-12 lg:-ml-64 z-10">
          <img src={iconoTalentea} alt="Icono Talentea" className="w-full h-full object-contain" />
        </div>
      </div>
    </main>
  );
}

export default Testimonios;
