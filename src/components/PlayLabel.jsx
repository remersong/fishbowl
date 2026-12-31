export default function PlayLabel({ minutes, name = "", className = "" }) {
  return (
    <span className={`flex items-center gap-3 px-5 py-3.5 text-lg leading-none font-bold transition-colors ${className}`}>
      <svg viewBox="0 0 12 14" className="w-3" fill="currentColor" aria-hidden="true"><path d="M0 0v14l12-7z" /></svg>
      Play{name && ` ${name}`}, {minutes} min
    </span>
  );
}
