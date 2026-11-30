const items = [
  "Talent Acquisition",
  "Reclutamiento",
  "Employer Branding",
  "Assessment",
  "Consultoría RRHH",
  "Executive Search",
  "Onboarding",
  "Desarrollo Laboral",
];

function Marquee() {
  return (
    <div className="w-full overflow-hidden bg-[var(--ta-surface-alt)] py-3 border-y border-sky-100">
      <div className="marquee-track flex whitespace-nowrap will-change-transform">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="text-sky-700 font-semibold text-sm mx-5 shrink-0">
            {item}
            <span className="text-pink-400 mx-3" aria-hidden="true">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default Marquee;
