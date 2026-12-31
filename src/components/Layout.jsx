import { Link, NavLink, Outlet, ScrollRestoration } from "react-router";
import { YOUTUBE } from "../sessions.js";
import Paper from "./Paper.jsx";

const PAGES = [["Sessions", "/sessions"], ["Music", "/music"], ["About", "/about"], ["Contact", "/contact"]];

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="gutters relative z-10 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-1 py-5 sm:py-7">
        {/* the logo goes here */}
        <Link to="/" viewTransition className="type-name hover:text-blue">Fish Bowl Sessions</Link>
        <nav aria-label="Main" className="flex gap-4 min-[360px]:gap-5 sm:gap-8">
          {PAGES.map(([name, to]) => (
            <NavLink key={to} to={to} viewTransition className={({ isActive }) => `py-1 font-medium hover:text-blue ${isActive ? "text-blue underline decoration-3 underline-offset-[0.3em]" : ""}`}>{name}</NavLink>
          ))}
        </nav>
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="mt-28 text-blue sm:mt-40">
        <Paper shape="edge" fit="xMidYMin slice" className="-mb-px h-[clamp(2.25rem,5.5vw,6rem)] w-full" />
        <div className="gutters flex items-baseline justify-between bg-blue pt-4 pb-8 text-white">
          <p className="type-name">Fish Bowl Sessions</p>
          <a href={YOUTUBE} className="link hover:text-sky">YouTube</a>
        </div>
      </footer>
      {/* a page opened by its address has no key of its own, so its place is kept by path */}
      <ScrollRestoration getKey={(at) => (at.key === "default" ? at.pathname : at.key)} />
    </div>
  );
}
