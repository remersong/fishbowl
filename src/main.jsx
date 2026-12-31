import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css";
import Layout from "./components/Layout.jsx";
import LoadError from "./components/LoadError.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Home from "./pages/Home.jsx";
import Music from "./pages/Music.jsx";
import NotFound from "./pages/NotFound.jsx";
import Session from "./pages/Session.jsx";
import Sessions from "./pages/Sessions.jsx";

// The admin only downloads when someone opens it
const page = (load) => async () => ({ Component: (await load()).default });

const router = createBrowserRouter([
  {
    path: "/admin",
    errorElement: <LoadError />,
    HydrateFallback: () => null,
    lazy: page(() => import("./admin/AdminLayout.jsx")),
    children: [
      { index: true, lazy: page(() => import("./admin/SessionList.jsx")) },
      { path: "sessions/:id", lazy: page(() => import("./admin/Editor.jsx")) },
      { path: "messages", lazy: page(() => import("./admin/Messages.jsx")) },
    ],
  },
  {
    element: <Layout />,
    errorElement: <LoadError />,
    HydrateFallback: () => null,
    children: [
      { index: true, element: <Home /> },
      { path: "sessions", element: <Sessions /> },
      { path: "sessions/:slug", element: <Session /> },
      { path: "music", element: <Music /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "admin/preview", lazy: page(() => import("./admin/PreviewPage.jsx")) },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
