import { IoIosArrowDropright } from "react-icons/io";
import estrella from '../../../assets/images/IconoEstrellaTransparente.png'
import imagenInicio from '../../../assets/images/ImagenDeInicio2.png'

function Inicio() {
  return (
    <section
      id="inicio"
      className="overflow-hidden scroll-mt-50 lg:min-h-[765px] flex flex-col lg:flex-row items-center justify-center px-4 sm:px-8 lg:px-16 xl:px-24 py-8 lg:py-0"
    >
      <div className="w-full lg:w-auto max-w-xl flex flex-col justify-center">
        <div className="animate-fade-in">
          <h2 className="relative font-display text-sky-700 text-[clamp(2.25rem,4.167vw,5rem)] leading-[1.12] lg:right-[clamp(1rem,3.385vw,4.0625rem)] lg:top-[clamp(-5.9375rem,-4.948vw,-3rem)]">
            CONECTAMOS
            <img
              src={estrella}
              alt="Estrella"
              className="absolute animate-[spin_8s_linear_infinite] size-[clamp(3rem,4.167vw,5rem)] top-[clamp(0.25rem,0.573vw,0.6875rem)] right-2 lg:right-auto lg:left-[clamp(10rem,28.385vw,34.0625rem)]"
            />
            <br />
            <span className="text-pink-500">TALENTO CON</span>
            <br />
            OPORTUNIDADES
          </h2>
        </div>

        <div className="animate-fade-in [--animate-delay:200ms] mt-6 text-left">
          <p className="text-sky-700 font-light text-[clamp(1rem,1.458vw,1.75rem)] max-w-[clamp(20rem,34.375vw,41.25rem)] lg:ml-[clamp(-3.75rem,-3.125vw,-1.5rem)] lg:mt-[clamp(-5.625rem,-4.688vw,-3rem)]">
            Conectamos talento con oportunidades que transforman personas, fortalecen equipos e impulsan organizaciones.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 mt-8 animate-slide-up [--animate-delay:400ms] justify-start">
          <a href="#vacantes" className="justify-center group px-4 py-2 sm:px-5 sm:py-3 rounded font-bold bg-pink-500 border-2 border-pink-500 text-white hover:bg-pink-600 hover:text-white hover:border-pink-600 active:scale-95 transition-all flex items-center text-[clamp(1rem,1.25vw,1.5rem)] lg:-ml-15">
            Ver Vacantes
            <IoIosArrowDropright className="pl-1.5 size-10 sm:pl-2 sm:size-12 text-white group-hover:text-white"/>
          </a>

          <a href="#landing" className="justify-center group px-4 py-2 sm:px-5 sm:py-3 rounded font-bold bg-white border-2 border-sky-700 text-sky-700 hover:bg-sky-700 hover:text-white active:scale-95 transition-all flex items-center text-[clamp(1rem,1.25vw,1.5rem)]">
            Postula Ahora
            <IoIosArrowDropright className="pl-1.5 size-10 sm:pl-2 sm:size-12 text-sky-700 group-hover:text-white"/>
          </a>
        </div>
      </div>

      <div className="hidden lg:flex w-full lg:w-[25rem] relative items-center justify-center min-h-[450px] lg:min-h-[600px]">
        <div className="absolute bg-pink-500 rounded-full w-[clamp(15rem,23.438vw,28.125rem)] aspect-square left-[5.5%] bottom-[10%]"></div>
        <div className="absolute bg-pink-500 rounded-full w-[clamp(6rem,5.859vw,7.03125rem)] aspect-square top-[15%] left-[85%]"></div>
        <img
          src={imagenInicio}
          alt="Imagen de inicio"
          className="relative z-10 h-[clamp(18rem,28.646vw,34.375rem)] max-w-none bottom-[clamp(1rem,2.604vw,3.125rem)] left-[clamp(0.125rem,0.26vw,0.3125rem)]"
        />
      </div>
    </section>
  );
}

export default Inicio;
