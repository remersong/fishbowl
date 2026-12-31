import "@fontsource/sorts-mill-goudy/latin-400.css";
import "@fontsource/sorts-mill-goudy/latin-400-italic.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css";
import Layout from "./components/Layout.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Home from "./pages/Home.jsx";
import Music from "./pages/Music.jsx";
import NotFound from "./pages/NotFound.jsx";
import Session from "./pages/Session.jsx";
import Sessions from "./pages/Sessions.jsx";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "sessions", element: <Sessions /> },
      { path: "sessions/:slug", element: <Session /> },
      { path: "music", element: <Music /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
