import { FaCheckCircle } from "react-icons/fa";
import { IoIosArrowDropright } from "react-icons/io";
import imagenNosotros from '../../../assets/images/ImagenDeNosotros.png.jpeg'

function Nosotros() {
  return (
    <main id="nosotros" className="cuerpo-nosotros w-full lg:min-h-[580px] xl:px-24 px-4 sm:px-8 pt-8 mx-auto flex flex-col lg:flex-row relative items-center justify-center gap-6 lg:gap-[clamp(1.5rem,2.083vw,2.5rem)] scroll-mt-50 lg:pt-0">
        
        <div className="contenido-izquierdo lg:mb-[clamp(3rem,4.167vw,5rem)] lg:translate-x-[clamp(-6.375rem,-5.313vw,-4rem)] lg:translate-y-[clamp(-2.5rem,-2.083vw,-1.5rem)]">
            
            <div className="titulo-nosotros">
                <h2 className="text-3xl lg:text-[clamp(2.25rem,2.5vw,3rem)] font-bold mb-8 text-sky-700 w-full lg:w-auto lg:whitespace-nowrap">
                  <span className="hidden lg:inline">
                    <a className="underline decoration-sky-700 decoration-4 underline-offset-15">¿Por q</a>ué elegir trabajar con <span className="text-pink-500">Talentea?</span>
                  </span>
                </h2>
            </div>
            
            <div className="lista-nosotros">
                
                <ul className="text-sky-700 mb-8 w-auto space-y-3 mt-8 lg:mt-[clamp(2rem,3.333vw,4rem)]">
                    
                    <li className="flex items-center gap-3 text-lg lg:text-[clamp(1.125rem,1.25vw,1.5rem)]">
                        <FaCheckCircle className="size-9 text-pink-500 shrink-0" />
                        <span>Acceso a oportunidades en empresas líderes</span>
                    </li>
                    <li className="flex items-center gap-3 text-lg lg:text-[clamp(1.125rem,1.25vw,1.5rem)]">
                        <FaCheckCircle className="size-9 text-pink-500 shrink-0" />
                        <span>Acompañamiento en cada parte del proceso</span>
                    </li>
                    <li className="flex items-center gap-3 text-lg lg:text-[clamp(1.125rem,1.25vw,1.5rem)]">
                        <FaCheckCircle className="size-9 text-pink-500 shrink-0" />
                        <span>Desarrollo profesional y crecimiento constante</span>
                    </li>
                    <li className="flex items-center gap-3 text-lg lg:text-[clamp(1.125rem,1.25vw,1.5rem)]">
                        <FaCheckCircle className="size-9 text-pink-500 shrink-0" />
                        <span>Ambiente laboral basado en el respeto y la colaboración</span>
                    </li>
                
                </ul>

            </div>
            
            <p className="text-left mb-6">
                <a
                    href="#landing"
                    className="inline-block text-base sm:text-lg font-semibold text-pink-500 hover:text-pink-600 hover:underline transition-all duration-300"
                >
                    ¿Listo para el próximo paso? Postula aquí →
                </a>
            </p>

            <div className="boton-nosotros">

                <a href="#testimonios" className="w-full sm:w-60 group px-4 rounded font-bold bg-pink-500 border-2 border-pink-500 text-white hover:bg-pink-600 hover:text-white active:scale-95 transition-all flex items-center justify-center">
                    Conocenos más
                    <IoIosArrowDropright className="pl-3 size-12 text-white group-hover:text-white"/>
                </a>
            
            </div>
        
        </div>

        <div className="contenido-derecho w-full lg:w-[clamp(14rem,18.75vw,22.5rem)] flex flex-col relative lg:absolute lg:right-[clamp(8rem,20.365vw,24.4375rem)] lg:top-[clamp(4rem,6.354vw,7.625rem)] z-10">
            <img src={imagenNosotros} alt="Imagen de nosotros" className="w-full h-auto max-w-full mt-auto min-[2000px]:max-[2300px]:-translate-x-[221px]"/>
        </div>

    </main>
  );
}

export default Nosotros;

