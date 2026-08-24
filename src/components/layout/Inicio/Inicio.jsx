import { IoIosArrowDropright } from "react-icons/io";
import estrella from '../../../assets/images/IconoEstrellaTransparente.png'
import imagenInicio from '../../../assets/images/ImagenDeInicio2.png'

function Inicio() {
  return (
    <main id="inicio" className="cuerpo-inicio w-full lg:min-h-[calc(100vh-116px)] mb-5 px-5 lg:pl-8 lg:pr-0 flex flex-col lg:flex-row items-center lg:items-start justify-center lg:justify-between gap-10 lg:pt-8 scroll-mt-50">
      
      <div className="contenido-izquierdo mt-5 lg:mt-0">

        <div className="titulo-inicio relative animate-fade-in">
          <h2 className="text-4xl lg:text-6xl mb-8 text-sky-700 w-full lg:w-150 font-display">CONECTAMOS <span className="text-pink-500">TALENTO CON</span> OPORTUNIDADES</h2>
          <img src={estrella} alt="Estrella" className="absolute -top-2 right-5 lg:right-27 size-16 lg:size-20 animate-[spin_8s_linear_infinite]"/>
        </div>

        <div className="descripcion-inicio animate-fade-in [--animate-delay:200ms]">
          
          <p className="text-sky-700 w-full lg:w-140 text-xl lg:text-2xl font-light">En talentea encontramos a las personas que impulsan el crecimiento de las mejores empresas del sector comercial</p>
          <p className="text-sky-700/70 mt-2 w-full lg:w-140 text-lg font-light">Únete a los talentos que ya forman parte de nuestra red</p>

        </div>

        <div className="botones-inicio flex flex-col sm:flex-row gap-4 mt-10 items-start animate-slide-up [--animate-delay:400ms]">
          
          <a href="#vacantes" className="justify-center group px-4 rounded font-bold bg-pink-500 border-2 border-pink-500 text-white hover:bg-pink-600 hover:text-white hover:border-pink-600 active:scale-95 transition-all flex items-center">
            Ver Vacantes
            <IoIosArrowDropright className="pl-3 size-12 text-white group-hover:text-white"/>
          </a>

          <a href="#landing" className="justify-center group px-4 rounded font-bold bg-white border-2 border-sky-700 text-sky-700 hover:bg-sky-700 hover:text-white active:scale-95 transition-all flex items-center">
            Postula Ahora
            <IoIosArrowDropright className="pl-3 size-12 text-sky-700 group-hover:text-white"/>
          </a>

        </div>

      </div>

      <div className="contenido-derecho w-full lg:w-1/2 max-w-md lg:max-w-none relative self-end lg:self-end -mr-5 lg:mr-0 z-10 -mt-30 lg:mt-0">
        <div className="relative w-[75%] lg:w-[58%] mx-auto lg:ml-auto lg:mr-0">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[125%] aspect-square bg-pink-500 rounded-full"></div>
          <div className="absolute top-[10%] right-[-12%] w-[42%] aspect-square bg-pink-500 rounded-full"></div>
          <img src={imagenInicio} alt="Imagen de inicio" className="relative z-10 w-full h-auto"/>
        </div>
      </div>

    </main>
  );
}

export default Inicio;

