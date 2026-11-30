import { useEffect, useRef, useState } from "react";

const stats = [
  { valor: 10,  sufijo: " años", etiqueta: "de experiencia" },
  { valor: 500, sufijo: "+",     etiqueta: "talentos colocados" },
  { valor: 150, sufijo: "+",     etiqueta: "empresas aliadas" },
  { valor: 95,  sufijo: "%",     etiqueta: "satisfacción" },
];

function useCountUp(target, duration = 1500, started = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, started]);
  return count;
}

function StatItem({ valor, sufijo, etiqueta, started }) {
  const count = useCountUp(valor, 1500, started);
  return (
    <div className="flex flex-col items-center gap-1 py-8 px-4">
      <span className="font-display text-4xl sm:text-5xl font-black text-pink-400 leading-none">
        {count}{sufijo}
      </span>
      <span className="text-white/75 text-sm font-medium text-center mt-1">{etiqueta}</span>
    </div>
  );
}

function StatsStrip() {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="w-full bg-sky-700">
      <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 divide-white/20 divide-x divide-y sm:divide-y-0">
        {stats.map((s) => (
          <StatItem key={s.etiqueta} {...s} started={started} />
        ))}
      </div>
    </div>
  );
}

export default StatsStrip;
