import { useState } from 'react';
import { useNavigationIndicator } from '../../../hooks/UsarIndicadorNavegacion';
import { navItems } from '../../../config/navegacion';
import logoBlanco from '../../../assets/images/PerfilTransparenteTalenteaBlanco.png'
import { IoMenu, IoClose } from "react-icons/io5";

function CabeceraPagina() {
  const sectionIds = navItems.map((item) => item.href.slice(1));
  const { indicatorStyle, ulRef, liRefs, updateIndicator } =
    useNavigationIndicator(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (index) => {
    updateIndicator(index);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 h-20 bg-sky-700 px-4 sm:px-8 lg:px-12">
      <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-between gap-4">
        <div className="logo w-36 shrink-0 lg:w-44">
          <img src={logoBlanco} alt="Logo de Talentea" className="max-w-full h-auto"/>
        </div>

        <button
          className="lg:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          {menuOpen ? <IoClose size={32}/> : <IoMenu size={32}/>}
        </button>

        <div className="hidden lg:flex items-center gap-5 text-center">
          <div className="navegacion">
            <ul ref={ulRef} className="relative flex gap-5 py-3">
            {navItems.map((item, index) => (
              <li
                key={index}
                ref={(el) => (liRefs.current[index] = el)}
                onClick={() => updateIndicator(index)}
                className="cursor-pointer"
              >
                <a href={item.href} className="text-white font-bold whitespace-nowrap">
                  {item.label}
                </a>
              </li>
            ))}
            <span
              className="absolute bottom-0 h-1 bg-white transition-all duration-300 ease-in-out rounded-full"
              style={{ width: indicatorStyle.width, left: indicatorStyle.left }}
            />
          </ul>
          </div>
          <div className="boton-postula">
            <a href="#landing" className="bg-pink-500 text-white font-bold py-2.5 px-6 rounded-3xl hover:bg-pink-600 active:scale-95 transition-all animate-cta-pulse whitespace-nowrap">POSTULA AHORA</a>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-sky-700 shadow-md py-4 px-4 flex flex-col gap-4 border-t border-sky-600">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              onClick={() => handleNavClick(index)}
              className="text-white font-bold text-lg py-2 hover:text-pink-300 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#landing"
            onClick={() => setMenuOpen(false)}
            className="bg-pink-500 text-white font-bold py-3 px-6 rounded-3xl text-center hover:bg-pink-600 active:scale-95 transition-all"
          >
            POSTULA AHORA
          </a>
        </div>
      )}
    </header>
  );
}

export default CabeceraPagina;
