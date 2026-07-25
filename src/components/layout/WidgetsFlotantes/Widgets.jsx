import { SiWhatsapp } from "react-icons/si";
import { BsTelephoneFill } from "react-icons/bs";
import { HiOutlineDevicePhoneMobile } from "react-icons/hi2";
import { UsarVisibilidadPieDePagina } from "../../../hooks/UsarVisibilidadPieDePagina";

function Widgets() {
    const { isVisible: isFooterVisible, footerTop } = UsarVisibilidadPieDePagina();

    const topPosition = isFooterVisible && footerTop
        ? Math.max(60, Math.min(footerTop, window.innerHeight - 60))
        : null;

    return (
        <main
            className={`widgets-flotantes flex gap-4 z-50 ${
                isFooterVisible && topPosition ? "hidden" : "fixed bottom-3.5 left-4 right-4 sm:right-auto"
            }`}
            style={isFooterVisible && topPosition ? {
                position: 'fixed',
                left: '1rem',
                top: `${topPosition}px`,
                transform: 'translateY(-50%)',
            } : undefined}
        >
            <a
                href="https://wa.me/51960489524"
                target="_blank"
                rel="noopener noreferrer"
                className="card-wsp flex-1 sm:flex-none sm:w-44 md:w-50 bg-green-500 px-4 py-2 rounded-lg flex items-center gap-2 sm:gap-3 transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
                <SiWhatsapp className="size-7 sm:size-8 text-white" />
                <div className="flex flex-col">
                    <p className="text-[10px] sm:text-sm text-white font-bold -mb-1">ESCRIBENOS AL</p>
                    <p className="text-[10px] sm:text-base text-white font-bold">WHATSAPP</p>
                </div>
            </a>
            <a
                href="tel:+51960489524"
                className={`card-llamada flex-1 sm:flex-none sm:w-44 md:w-50 px-4 py-2 rounded-lg flex items-center gap-2 sm:gap-1 transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                    isFooterVisible ? "bg-white" : "bg-sky-700"
                }`}
            >
                <div className="relative">
                    <HiOutlineDevicePhoneMobile className="size-7 sm:size-8 text-pink-500" />
                    <BsTelephoneFill className="size-3 text-pink-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>
                <div className="flex flex-col">
                    <p className={`text-[10px] sm:text-sm font-bold -mb-1 ${
                        isFooterVisible ? "text-sky-700" : "text-white"
                    }`}>LLÁMANOS AL</p>
                    <p className="text-[10px] sm:text-base text-pink-500 font-bold">960489524</p>
                </div>
            </a>
        </main>
    )
}

export default Widgets;