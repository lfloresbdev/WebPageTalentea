function MisionVision() {
    return (
        <main id="mision-vision" className="cuerpo-testimonio px-4 sm:px-8 pt-8 lg:py-0 lg:pt-8 min-h-[100dvh] lg:min-h-0 lg:h-[calc(100vh-116px)] mx-auto flex flex-col items-center justify-start sm:justify-center scroll-mt-25 snap-start gap-6 sm:gap-8">
            <div className="mision text-center w-full max-w-4xl flex flex-col items-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-2 sm:mb-4 text-sky-700">Nuest<a className="underline decoration-sky-700 decoration-3 underline-offset-15">ra m</a>isión</h2>
                <p className="text-neutral-600 text-lg lg:text-2xl mb-6 sm:mb-10 text-left sm:text-justify w-full max-w-2xl lg:w-150">Impulsamos el crecimiento de las organizaciones identificando y conectando talento con potencial, experiencia y compromiso, generando oportunidades que beneficien tanto a las empresas como a las personas.</p>
            </div>
            <div className="vision text-center w-full max-w-4xl flex flex-col items-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-2 sm:mb-4 text-sky-700">Nuest<a className="underline decoration-sky-700 decoration-3 underline-offset-15">ra v</a>isión</h2>
                <p className="text-neutral-600 text-lg lg:text-2xl text-left sm:text-justify w-full max-w-2xl lg:w-150">Construir un futuro donde cada organización encuentre el talento que necesita y cada persona tenga la oportunidad de desarrollar su máximo potencial profesional.</p>
            </div>
            <p className="text-center mt-6 sm:mt-12">
                <a
                    href="#landing"
                    className="inline-block text-lg font-semibold text-pink-500 hover:text-pink-600 hover:underline transition-all duration-300"
                >
                    ¿Listo para el próximo paso? Postula aquí →
                </a>
            </p>
        </main>
    );
}

export default MisionVision;
