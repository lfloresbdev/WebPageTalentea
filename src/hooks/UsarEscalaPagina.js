import { useEffect } from 'react';

const DESIGN_WIDTH = 1920;

export function UsarEscalaPagina() {
  useEffect(() => {
    const landscapeMedia = window.matchMedia('(orientation: landscape)');

    const aplicar = () => {
      const esLandscape = landscapeMedia.matches;
      const width = window.innerWidth;

      if (esLandscape && width < DESIGN_WIDTH) {
        document.documentElement.style.zoom = (width / DESIGN_WIDTH).toFixed(4);
      } else {
        document.documentElement.style.zoom = '';
      }
    };

    aplicar();
    window.addEventListener('resize', aplicar);
    landscapeMedia.addEventListener('change', aplicar);

    return () => {
      window.removeEventListener('resize', aplicar);
      landscapeMedia.removeEventListener('change', aplicar);
      document.documentElement.style.zoom = '';
    };
  }, []);
}
