import { Suspense, useEffect } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigationType } from "react-router";
import { YOUTUBE } from "../sessions.js";

const PAGES = [["Sessions", "/sessions"], ["Music", "/music"], ["About", "/about"], ["Contact", "/contact"]];

export default function Layout() {
  const { pathname } = useLocation();
  const how = useNavigationType();
  // New pages start at the top. Going back keeps your place.
  useEffect(() => { if (how !== "POP") window.scrollTo(0, 0); }, [pathname, how]);

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-5 sm:px-10">
      <header className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 py-6 sm:py-8">
        <Link to="/" className="text-xl font-medium tracking-tight">Fish Bowl</Link>
        <nav aria-label="Main" className="flex gap-5 sm:gap-8">
          {PAGES.map(([name, to]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `underline-offset-4 hover:underline ${isActive ? "underline" : ""}`}>{name}</NavLink>
          ))}
        </nav>
      </header>
      <main className="flex-1 pt-4 pb-24 sm:pt-8 sm:pb-32"><Suspense><Outlet /></Suspense></main>
      <footer className="flex justify-between border-t border-neutral-200 py-8 text-sm">
        <p>Fish Bowl Sessions</p>
        <a href={YOUTUBE} className="underline-offset-4 hover:underline">YouTube</a>
      </footer>
    </div>
  );
}
