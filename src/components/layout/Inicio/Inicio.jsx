import { IoIosArrowDropright } from "react-icons/io";
import estrella from '../../../assets/images/IconoEstrellaTransparente.png'
import imagenInicio from '../../../assets/images/ImagenDeInicio2.png'

function Inicio() {
  return (
    <section
      id="inicio"
      className="overflow-hidden scroll-mt-50 lg:min-h-[780px] mb-5 flex flex-col lg:flex-row items-center justify-center px-4 sm:px-8 lg:px-16 xl:px-24 py-8 lg:py-0"
    >
      <div className="w-full lg:w-auto max-w-xl flex flex-col justify-center">
        <div className="animate-fade-in">
          <h2 className="relative font-display text-sky-700" style={{ fontSize: 80, lineHeight: 1.12, right: 65, top: -95 }}>
            CONECTAMOS
            <img
              src={estrella}
              alt="Estrella"
              className="absolute animate-[spin_8s_linear_infinite]"
              style={{ top: 11, left: 545, width: 80, height: 80 }}
            />
            <br />
            <span className="text-pink-500">TALENTO CON</span>
            <br />
            OPORTUNIDADES
          </h2>
        </div>

        <div className="animate-fade-in [--animate-delay:200ms] mt-6 text-left">
          <p className="text-sky-700 font-light" style={{ fontSize: 28, maxWidth: 660, marginLeft: -60, marginTop: -90 }}>
            Conectamos talento con oportunidades que transforman personas, fortalecen equipos e impulsan organizaciones.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 mt-8 animate-slide-up [--animate-delay:400ms] justify-start">
          <a href="#vacantes" className="justify-center group px-5 py-3 rounded font-bold bg-pink-500 border-2 border-pink-500 text-white hover:bg-pink-600 hover:text-white hover:border-pink-600 active:scale-95 transition-all flex items-center text-[24px] -ml-15">
            Ver Vacantes
            <IoIosArrowDropright className="pl-2 size-12 text-white group-hover:text-white"/>
          </a>

          <a href="#landing" className="justify-center group px-5 py-3 rounded font-bold bg-white border-2 border-sky-700 text-sky-700 hover:bg-sky-700 hover:text-white active:scale-95 transition-all flex items-center text-[24px]">
            Postula Ahora
            <IoIosArrowDropright className="pl-2 size-12 text-sky-700 group-hover:text-white"/>
          </a>
        </div>
      </div>

      <div className="w-full lg:w-[400px] relative flex items-center justify-center min-h-[450px] lg:min-h-[600px]">
        <div className="absolute bg-pink-500 rounded-full" style={{ width: 450, height: 450, left: '5.5%', bottom: '10%' }}></div>
        <div className="absolute bg-pink-500 rounded-full" style={{ width: 112.5, height: 112.5, top: '15%', left: '85%' }}></div>
        <img
          src={imagenInicio}
          alt="Imagen de inicio"
          className="relative z-10"
          style={{ height: 550, maxWidth: 'none', bottom: 50, left: 5 }}
        />
      </div>
    </section>
  );
}

export default Inicio;
