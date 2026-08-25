import { useState, useEffect } from 'react';

export function UsarEscalaCanvas(canvasWidth, canvasHeight, maxHeight = Infinity) {
  const [scale, setScale] = useState(() => {
    if (typeof window === 'undefined') return 1;
    return Math.min(
      1,
      window.innerWidth / canvasWidth,
      maxHeight / canvasHeight
    );
  });

  useEffect(() => {
    const actualizar = () => {
      setScale(Math.min(
        1,
        window.innerWidth / canvasWidth,
        maxHeight / canvasHeight
      ));
    };
    actualizar();
    window.addEventListener('resize', actualizar);
    return () => window.removeEventListener('resize', actualizar);
  }, [canvasWidth, canvasHeight, maxHeight]);

  return scale;
}
