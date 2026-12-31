import { createContext, useContext, useEffect, useId, useRef } from "react";

export const input = "block w-full border border-neutral-400 bg-white px-3 py-2.5 text-base placeholder:text-neutral-500 hover:border-black focus:border-black focus:outline-2 focus:-outline-offset-2 focus:outline-black aria-invalid:border-red-700";

const LOOKS = {
  main: "bg-black text-white hover:bg-neutral-700",
  plain: "border border-neutral-400 bg-white hover:border-black",
  quiet: "underline underline-offset-4 hover:no-underline",
};
export function Button({ look = "plain", className = "", ...props }) {
  return <button type="button" className={`cursor-pointer whitespace-nowrap disabled:cursor-default disabled:opacity-50 ${look === "quiet" ? "" : "px-4 py-2.5"} ${LOOKS[look]} ${className}`} {...props} />;
}

const ICONS = { up: "M4 10l4-4 4 4", down: "M4 6l4 4 4-4", remove: "M4 4l8 8M12 4l-8 8" };
// A small square button. `label` is what screen readers say, and the tooltip
export function IconButton({ icon, label, ...props }) {
  return (
    <button type="button" aria-label={label} title={label} className="grid size-10 shrink-0 cursor-pointer place-items-center text-neutral-600 hover:bg-neutral-100 hover:text-black disabled:cursor-default disabled:opacity-25 disabled:hover:bg-transparent" {...props}>
      <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={ICONS[icon]} /></svg>
    </button>
  );
}

export function Field({ label, missing, children, className = "" }) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 flex justify-between gap-4 font-medium">{label}{missing && <span className="font-normal text-red-700">Needed to publish</span>}</label>
      {children({ id, "aria-invalid": missing || undefined, className: input })}
    </div>
  );
}

export function Section({ name, title, missing, children }) {
  return (
    <section id={name} tabIndex={-1} className="scroll-mt-28 border-t border-neutral-300 py-8 focus:outline-none">
      <h2 className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4">{title}{missing && <span className="text-base font-normal tracking-normal text-red-700">{missing}</span>}</h2>
      {children}
    </section>
  );
}

export function Dialog({ title, children, onClose }) {
  const box = useRef(null);
  useEffect(() => { const it = box.current; it.showModal(); return () => it.close(); }, []);
  return (
    <dialog ref={box} aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === box.current) onClose(); }} className="m-auto w-[min(33rem,calc(100vw-2.5rem))] bg-white backdrop:bg-black/50">
      <div className="p-6 sm:p-8">
        <h2 className="mb-3">{title}</h2>
        {children}
      </div>
    </dialog>
  );
}

// toast("Published.", { label: "See it", href: "/…" }) or { label: "Undo", run }
export const Toast = createContext(null);
export const useToast = () => useContext(Toast);

export function Problem({ error, className = "" }) {
  if (!error) return null;
  return (
    <p role="alert" className={`text-red-700 ${className}`}>
      {error.message} {error.signedOut && <a href="/admin" target="_blank" className="underline underline-offset-4">Sign in again in a new tab</a>}
      {error.signedOut && ", then come back here. Nothing on this page is lost."}
    </p>
  );
}
