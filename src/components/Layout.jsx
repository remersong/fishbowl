import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from "react-router";
import { YOUTUBE } from "../sessions.js";
import Fish from "./Fish.jsx";

const PAGES = [["Sessions", "/sessions"], ["Music", "/music"], ["About", "/about"], ["Contact", "/contact"]];
// These pages open on green cloth, so the header sits on it in white
const ON_CLOTH = ["/", "/contact"];

export default function Layout() {
  const { pathname } = useLocation();
  const onCloth = ON_CLOTH.includes(pathname);

  return (
    <div className="relative flex min-h-screen flex-col">
      <header className={`gutters absolute inset-x-0 top-0 z-10 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-1 py-5 sm:py-7 ${onCloth ? "text-white" : ""}`}>
        {/* the cover already says the name, in much bigger letters */}
        {pathname === "/" ? <span /> : <Link to="/" viewTransition className="text-2xl tracking-tight">Fish Bowl</Link>}
        <nav aria-label="Main" className="flex gap-4 min-[360px]:gap-5 sm:gap-9">
          {PAGES.map(([name, to]) => (
            <NavLink key={to} to={to} viewTransition className={({ isActive }) => `py-1 decoration-1 underline-offset-[0.3em] hover:underline ${isActive ? "underline" : ""}`}>{name}</NavLink>
          ))}
        </nav>
      </header>
      <main className="flex flex-1 flex-col"><Outlet /></main>
      <footer className={`cloth gutters flex items-baseline justify-between py-10 ${pathname === "/contact" ? "" : "mt-28 sm:mt-44"}`}>
        <p>Fish Bowl Sessions</p>
        <a href={YOUTUBE} className="link mr-20 sm:mr-28">YouTube</a>
      </footer>
      <Fish />
      {/* a page opened by its address has no key of its own, so its place is kept by path */}
      <ScrollRestoration getKey={(at) => (at.key === "default" ? at.pathname : at.key)} />
    </div>
  );
}
