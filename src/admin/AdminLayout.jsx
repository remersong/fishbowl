import { useCallback, useRef, useState } from "react";
import { Link, NavLink, Outlet, useMatch } from "react-router";
import { Toast } from "./ui.jsx";

const tab = ({ isActive }) => `py-1 underline-offset-8 hover:underline ${isActive ? "underline" : ""}`;

export default function AdminLayout() {
  const [toast, setToast] = useState(null);
  const timer = useRef(0);
  const show = useCallback((text, action) => {
    clearTimeout(timer.current);
    setToast({ text, action });
    timer.current = setTimeout(() => setToast(null), 9000);
  }, []);
  const editing = useMatch("/admin/sessions/:id");

  return (
    <Toast value={show}>
      <title>Fish Bowl admin</title>
      {/* the editor has its own bar */}
      {!editing && (
        <header className="mx-auto flex max-w-5xl flex-wrap items-baseline gap-x-8 gap-y-2 px-5 py-6 sm:px-10">
          <Link to="/admin" className="mr-auto text-xl font-medium tracking-tight">Fish Bowl</Link>
          <nav aria-label="Admin" className="flex flex-wrap gap-x-6">
            <NavLink end to="/admin" className={tab}>Sessions</NavLink>
            <NavLink to="/admin/messages" className={tab}>Messages</NavLink>
            <a href="/" target="_blank" className="py-1 underline-offset-8 hover:underline">View site</a>
            {!import.meta.env.DEV && <a href="/cdn-cgi/access/logout" className="py-1 underline-offset-8 hover:underline">Sign out</a>}
          </nav>
        </header>
      )}
      <Outlet />
      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center p-5">
        {toast && (
          <p className="pointer-events-auto flex items-baseline gap-5 bg-black px-5 py-3.5 text-white">
            {toast.text}
            {toast.action?.href && <a href={toast.action.href} target="_blank" className="underline underline-offset-4">{toast.action.label}</a>}
            {toast.action?.run && <button type="button" onClick={() => { setToast(null); toast.action.run(); }} className="cursor-pointer underline underline-offset-4">{toast.action.label}</button>}
          </p>
        )}
      </div>
    </Toast>
  );
}
