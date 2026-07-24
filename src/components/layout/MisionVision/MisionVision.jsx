function MisionVision() {
    return (
        <main id="mision-vision" className="cuerpo-testimonio px-8 pb-8 h-150 mx-auto flex flex-col items-center scroll-mt-36 justify-center">
            <div className="mision text-center w-100 flex flex-col items-center">
                <h2 className="text-3xl font-bold mb-4 text-sky-700">Nuest<a className="underline decoration-sky-700 decoration-3 underline-offset-15">ra m</a>isión</h2>
                <p className="text-neutral-600 text-2xl mb-10 text-justify w-150">Impulsamos el crecimiento de las organizaciones identificando y conectando talento con potencial, experiencia y compromiso, generando oportunidades que beneficien tanto a las empresas como a las personas.</p>
            </div>
            <div className="vision text-center w-100 flex flex-col items-center">
                <h2 className="text-3xl font-bold mb-4 text-sky-700">Nuest<a className="underline decoration-sky-700 decoration-3 underline-offset-15">ra v</a>isión</h2>
                <p className="text-neutral-600 text-2xl text-justify w-150">Construir un futuro donde cada organización encuentre el talento que necesita y cada persona tenga la oportunidad de desarrollar su máximo potencial profesional.</p>
            </div>
            <p className="text-center mt-12">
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
