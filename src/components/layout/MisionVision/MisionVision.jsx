import oficinaImg from '../../../assets/images/OficinaReclutamiento.jpg'

function MisionVision() {
  return (
    <main id="mision-vision" className="cuerpo-testimonio w-full scroll-mt-20">
      {/* Cinematic photo band */}
      <div className="relative h-48 w-full overflow-hidden sm:h-56">
        <img
          src={oficinaImg}
          alt="Reclutamiento en acción"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-sky-950/80 via-sky-900/60 to-sky-950/80" />
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-sky-200/80">Propósito &amp; Dirección</p>
        </div>
      </div>

      <div className="px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <section className="mision max-w-2xl">
            <h2 className="mb-4 text-2xl font-bold text-sky-700 sm:text-3xl">Nuestra <span className="underline decoration-sky-700 decoration-2 underline-offset-8">misión</span></h2>
            <p className="text-base leading-relaxed text-neutral-600 sm:text-lg">Impulsamos el crecimiento de las organizaciones identificando y conectando talento con potencial, experiencia y compromiso, generando oportunidades que beneficien tanto a las empresas como a las personas.</p>
          </section>

          <section className="vision max-w-2xl">
            <h2 className="mb-4 text-2xl font-bold text-sky-700 sm:text-3xl">Nuestra <span className="underline decoration-sky-700 decoration-2 underline-offset-8">visión</span></h2>
            <p className="text-base leading-relaxed text-neutral-600 sm:text-lg">Construir un futuro donde cada organización encuentre el talento que necesita y cada persona tenga la oportunidad de desarrollar su máximo potencial profesional.</p>
          </section>

          <p className="text-center lg:col-span-2">
            <a href="#landing" className="inline-block min-h-11 text-base font-semibold text-pink-500 transition-[color] duration-150 hover:text-pink-600 hover:underline sm:text-lg">
              ¿Listo para el próximo paso? Postula aquí →
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}

export default MisionVision;
