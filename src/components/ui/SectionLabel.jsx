function SectionLabel({ children, color = "sky", className = "" }) {
  const colorClass = color === "pink" ? "text-pink-500" : "text-sky-700";
  return (
    <p
      aria-hidden="true"
      className={`font-impact uppercase tracking-wider text-5xl sm:text-6xl leading-none select-none ${colorClass} ${className}`}
    >
      {children}
    </p>
  );
}

export default SectionLabel;
