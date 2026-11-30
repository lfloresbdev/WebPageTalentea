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
                    <span className="absolute top-2 left-3 font-display text-7xl text-pink-400/20 leading-none select-none" aria-hidden="true">"</span>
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
    <main id="testimonios" className="cuerpo-testimonio w-full scroll-mt-20 px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <div className="cabecera-de-testimonios mx-auto mb-6 w-full max-w-6xl">
        <h2 className="text-2xl font-bold text-sky-700 sm:text-3xl lg:text-4xl">Lo que dicen nuestros <span className="text-pink-500">talentos</span></h2>
      </div>

      <div className="relative mx-auto w-full max-w-5xl px-4 sm:px-10 lg:px-14">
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

      <div className="footer-testimonios relative mx-auto mt-8 flex w-full max-w-5xl flex-col items-center justify-center gap-6 px-4 sm:flex-row sm:gap-8">
        <div className="relative w-full max-w-2xl rounded-lg bg-sky-950 p-6">
          <div className="sm:hidden absolute top-4 right-1 size-16 z-10">
            <img src={iconoTalentea} alt="Icono Talentea" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-white font-bold text-xl lg:text-3xl w-full lg:w-87 mb-3 pr-14 sm:pr-0">¿Listo para tu próximo reto profesional?</h1>
          <p className="text-white/70 font-light text-sm w-full lg:w-74 mb-4 pr-14 sm:pr-0">Postula ahora y da el siguiente paso en tu carrera. Miles de oportunidades te esperan.</p>
          <div className="flex flex-wrap gap-3">
            <a href="#landing" className="group px-4 py-2 rounded font-bold bg-pink-500 border-2 border-pink-500 text-white hover:bg-pink-600 hover:border-pink-600 flex items-center justify-center whitespace-nowrap transition-colors">
              Postula Ahora
              <IoIosArrowDropright className="pl-2 size-10 text-white" />
            </a>
            <a href="#vacantes" className="px-4 py-2 rounded font-bold border-2 border-white/40 text-white/80 hover:bg-white/10 flex items-center justify-center whitespace-nowrap transition-colors text-sm">
              Ver Vacantes
            </a>
          </div>
        </div>
        <div className="relative z-10 hidden size-40 shrink-0 sm:block lg:size-48">
          <img src={iconoTalentea} alt="Icono Talentea" className="w-full h-full object-contain" />
        </div>
      </div>
    </main>
  );
}

export default Testimonios;
