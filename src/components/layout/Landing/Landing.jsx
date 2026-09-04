import { Fragment, useEffect } from "react";
import { IoIosRefresh } from "react-icons/io";
import confetti from "canvas-confetti";
import { UsarFormularioLanding } from "../../../hooks/UsarFormularioLanding"
import areas from "../../../config/areasInteres"

function StepIndicator({ step }) {
  const labels = ["Datos", "Área", "CV"]
  return (
    <div className="flex items-center justify-center gap-0 mb-6">
      {[1, 2, 3].map((s) => (
        <Fragment key={s}>
          <div className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-all duration-300 ${
                s <= step
                  ? "bg-sky-700 text-white"
                  : "bg-gray-200 text-gray-400"
              }`}
            >
              {s < step ? "✓" : s}
            </div>
            <span
              className={`text-xs ml-1.5 ${
                s <= step ? "text-sky-700 font-medium" : "text-gray-400"
              }`}
            >
              {labels[s - 1]}
            </span>
          </div>
          {s < 3 && (
            <div
              className={`w-8 sm:w-12 h-0.5 mx-1 sm:mx-2 transition-all duration-300 ${
                s < step ? "bg-sky-700" : "bg-gray-200"
              }`}
            />
          )}
        </Fragment>
      ))}
    </div>
  )
}

function SuccessView({ reiniciar }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.5 },
      })
    }, 200)
    return () => clearTimeout(timer)
  }, [])

  const compartirWhatsApp = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent("¡Acabo de registrarme en Talentea! 🎉 Encuentra tu próxima oportunidad aquí: " + window.location.href)}`,
      "_blank"
    )
  }

  const compartirLinkedIn = () => {
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`,
      "_blank"
    )
  }

  const copiarLink = () => {
    navigator.clipboard.writeText(window.location.href)
  }

  return (
    <div className="text-center">
      <div className="text-5xl mb-4">🎉</div>
      <h1 className="landing-title text-3xl md:text-4xl lg:text-5xl font-bold text-sky-700 mb-4">
        ¡Registro Exitoso!
      </h1>
      <p className="text-gray-600 mb-6">
        Hemos recibido tus datos. Te contactaremos pronto con oportunidades afines a tu perfil.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
        <button
          type="button"
          onClick={compartirWhatsApp}
          className="bg-green-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors cursor-pointer"
        >
          Compartir en WhatsApp
        </button>
        <button
          type="button"
          onClick={compartirLinkedIn}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer"
        >
          Compartir en LinkedIn
        </button>
        <button
          type="button"
          onClick={copiarLink}
          className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-300 transition-colors cursor-pointer"
        >
          Copiar enlace
        </button>
      </div>

      <button
        type="button"
        onClick={reiniciar}
        className="text-sky-700 font-medium hover:underline cursor-pointer"
      >
        Volver a iniciar
      </button>
    </div>
  )
}

function Landing() {
  const {
    step,
    nombre, setNombre,
    email, setEmail,
    telefono, setTelefono,
    areaInteres, setAreaInteres,
    cv,
    manejarArchivo, quitarCv,
    loading, subiendoCv, error, exito,
    handleSubmit, reiniciar,
    siguientePaso, pasoAnterior,
  } = UsarFormularioLanding()

  const inputClass = "peer border-2 rounded-md border-gray-300 px-4 h-10 w-full focus:border-sky-700 focus:ring-2 focus:ring-sky-700 focus:outline-none placeholder:text-transparent"

  return (
    <div id="landing" className="cuerpo-landing md:min-h-[620px] mt-10 lg:mt-25 mb-10 scroll-mt-50 flex flex-col justify-start px-4 sm:px-8 xl:px-24">
      <div className="bg-gray-50/35 inset-shadow-sm shadow-xl rounded-xl p-6 sm:p-12 max-w-lg mx-auto w-full">
        {exito ? (
          <SuccessView reiniciar={reiniciar} />
        ) : (
          <>
            <h1 className="landing-title text-3xl md:text-4xl lg:text-5xl font-bold text-sky-700 text-center mb-4">
              Regístrate Ahora
            </h1>

            <StepIndicator step={step} />

            {error && (
              <p className="text-red-600 text-sm text-center mb-4">{error}</p>
            )}

            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <div className="flex flex-col gap-4 animate-fade-in">
                  <div className="input-flotante">
                    <input
                      type="text"
                      name="nombre"
                      placeholder="Escribe tu nombre y apellidos"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, ''))}
                      className={`${inputClass} nombre-landing`}
                    />
                    <label className="label-flotante">Nombre y apellidos</label>
                  </div>
                  <div className="input-flotante">
                    <input
                      type="email"
                      name="email"
                      placeholder="Escribe tu correo electrónico"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`${inputClass} correo-landing`}
                    />
                    <label className="label-flotante">Correo electrónico</label>
                  </div>
                  <div className="input-flotante">
                    <input
                      type="text"
                      name="telefono"
                      placeholder="Escribe tu número de teléfono"
                      value={telefono}
                      onChange={(e) => setTelefono(e.target.value.replace(/\D/g, ''))}
                      className={`${inputClass} telefono-landing`}
                    />
                    <label className="label-flotante">Teléfono</label>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="animate-fade-in">
                  <p className="text-gray-600 text-sm text-center mb-4">
                    ¿Cuál es tu área de interés?
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {areas.map((a) => (
                      <button
                        type="button"
                        key={a.id}
                        onClick={() => setAreaInteres(a.nombre)}
                        className={`p-3 rounded-lg border-2 text-center transition-all duration-200 cursor-pointer ${
                          areaInteres === a.nombre
                            ? "border-sky-700 bg-sky-50 text-sky-700"
                            : "border-gray-200 text-gray-600 hover:border-gray-300"
                        }`}
                      >
                        <span className="text-2xl block mb-1">{a.icono}</span>
                        <span className="text-sm font-medium">{a.nombre}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="animate-fade-in">
                  <p className="text-gray-600 text-sm text-center mb-1">
                    ¿Quieres adjuntar tu CV?
                  </p>
                  <p className="text-gray-400 text-xs text-center mb-4">
                    Opcional — PDF o Word, máx. 5MB
                  </p>

                  {!cv ? (
                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-8 cursor-pointer hover:border-sky-700 hover:bg-sky-50/30 transition-all duration-200">
                      <span className="text-3xl mb-2">📄</span>
                      <span className="text-sm text-gray-500">
                        Haz clic para seleccionar archivo
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        onChange={(e) => manejarArchivo(e.target.files[0])}
                      />
                    </label>
                  ) : (
                    <div className="flex items-center justify-between bg-sky-50 border border-sky-200 rounded-lg p-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-lg shrink-0">📎</span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-sky-700 truncate">
                            {cv.nombre}
                          </p>
                          <p className="text-xs text-gray-400">CV adjunto</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={quitarCv}
                        className="text-red-500 hover:text-red-700 text-sm font-medium shrink-0 ml-2 cursor-pointer"
                      >
                        Quitar
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between mt-6">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={pasoAnterior}
                    className="text-sky-700 font-medium hover:underline cursor-pointer"
                  >
                    ← Atrás
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={siguientePaso}
                    className="bg-sky-700 text-white py-2 px-15 rounded-2xl border-2 border-sky-700 hover:bg-white hover:text-sky-700 transition-all duration-300 ease-in-out cursor-pointer"
                  >
                    Siguiente →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading}
                    className="bg-sky-700 text-white py-2 px-10 rounded-2xl border-2 border-sky-700 hover:bg-white hover:text-sky-700 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center gap-2"
                  >
                    {loading && <IoIosRefresh className="size-5 animate-[spin_1s_linear_infinite]" />}
                    {loading ? (subiendoCv ? "Subiendo CV..." : "Enviando...") : "Enviar"}
                  </button>
                )}
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export default Landing
