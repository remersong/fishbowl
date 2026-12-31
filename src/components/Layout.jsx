import { Link, NavLink, Outlet, ScrollRestoration } from "react-router";
import { YOUTUBE } from "../sessions.js";

const PAGES = [["Sessions", "/sessions"], ["Music", "/music"], ["About", "/about"], ["Contact", "/contact"]];

export default function Layout() {
  return (
    <div className="mx-auto flex min-h-screen max-w-[92rem] flex-col px-5 sm:px-10 lg:px-16">
      <header className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-1 py-6 sm:py-9">
        <Link to="/" viewTransition className="text-xl tracking-tight text-green">Fish Bowl</Link>
        <nav aria-label="Main" className="flex gap-5 sm:gap-8">
          {PAGES.map(([name, to]) => (
            <NavLink key={to} to={to} viewTransition className={({ isActive }) => `py-1 hover:text-green ${isActive ? "text-green underline decoration-1 underline-offset-[0.35em]" : ""}`}>{name}</NavLink>
          ))}
        </nav>
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="mt-28 flex justify-between py-9 sm:mt-40">
        <p className="text-green">Fish Bowl Sessions</p>
        <a href={YOUTUBE} className="link">YouTube</a>
      </footer>
      {/* a page opened by its address has no key of its own, so its place is kept by path */}
      <ScrollRestoration getKey={(at) => (at.key === "default" ? at.pathname : at.key)} />
    </div>
  );
}
