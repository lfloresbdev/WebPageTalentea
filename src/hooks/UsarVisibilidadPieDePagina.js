import { useState, useEffect, useRef } from "react";

export function UsarVisibilidadPieDePagina() {
    const [isVisible, setIsVisible] = useState(false);
    const [footerTop, setFooterTop] = useState(null);
    const isVisibleRef = useRef(isVisible);

    useEffect(() => {
        isVisibleRef.current = isVisible;
    }, [isVisible]);

    useEffect(() => {
        const footer = document.querySelector(".pie-pagina");
        if (!footer) return;

        const actualizar = () => {
            const rect = footer.getBoundingClientRect();
            setFooterTop(rect.top + rect.height / 2);
        };

        const observer = new IntersectionObserver(
            ([entry]) => setIsVisible(entry.isIntersecting),
            { threshold: 0.3 }
        );
        observer.observe(footer);

        const handleScroll = () => {
            if (isVisibleRef.current) actualizar();
        };

        window.addEventListener("scroll", handleScroll);
        window.addEventListener("resize", actualizar);

        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", actualizar);
        };
    }, []);

    return { isVisible, footerTop };
}
