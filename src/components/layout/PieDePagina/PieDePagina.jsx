import { SiFacebook } from "react-icons/si";
import { SiInstagram } from "react-icons/si";
import { SiTiktok } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { SiWhatsapp } from "react-icons/si";
import { PiMapPinAreaBold } from "react-icons/pi";
import logoFooter from '../../../assets/images/TalenteaFooter.png'

function PieDePagina() {
    return (
        <footer className="pie-pagina w-full bg-sky-700 px-4 py-8 sm:px-8 lg:px-12">
            <div className="mx-auto mb-6 grid w-full max-w-6xl grid-cols-1 items-center gap-8 sm:grid-cols-2 sm:gap-12">
                <div className="logo-redes flex flex-col items-center">
                    <img src={logoFooter} alt="Talentea" className="h-auto w-40 max-w-full text-2xl font-bold text-white sm:w-60"/>
                    <ul className="flex gap-2 mb-5">
                        <li><a href="https://www.facebook.com/profile.php?id=100089703863418&locale=es_LA" target="_blank" rel="noopener noreferrer" className="text-white font-bold"><SiFacebook className="size-6 text-white bg-sky-700" /></a></li>
                        <li><a href="#" target="_blank" rel="noopener noreferrer" className="text-white font-bold"><SiInstagram className="size-6 text-white bg-sky-700" /></a></li>
                        <li><a href="https://www.tiktok.com/@talentea.pe" target="_blank" rel="noopener noreferrer" className="text-white font-bold"><SiTiktok className="size-6 text-white bg-sky-700" /></a></li>
                        <li><a href="#" target="_blank" rel="noopener noreferrer" className="text-white font-bold"><FaLinkedin className="size-6 text-white bg-sky-700"/></a></li>
                    </ul>
                </div>

                
                <div className="informacion justify-self-center sm:justify-self-end">
                    <p className="mt-0 flex-col text-xl font-bold text-white md:text-2xl">Información</p>
                    <ul>
                        <li><a href="#" target="_blank" rel="noopener noreferrer" className="text-white font-light text-lg flex gap-2 align-center"> <SiWhatsapp className="size-6 text-white bg-sky-700 mt-0.5"/>973195714</a></li>
                        <li><a href="#" target="_blank" rel="noopener noreferrer" className="text-white font-light text-lg flex gap-2 align-center mt-2"> <PiMapPinAreaBold className="size-7 text-white bg-sky-700"/>Lima, Perú. Los Olivos</a></li>
                    </ul>
                </div>
            </div>
            <p className="text-white/60 text-sm text-center">© 2025 Talentea. Todos los derechos reservados.</p>
        </footer>
    );
}

export default PieDePagina;
