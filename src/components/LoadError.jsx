import { useRouteError } from "react-router";

export default function LoadError() {
  console.error(useRouteError());
  return (
    <div className="px-5 py-24 text-center">
      <p>This page didn’t load.</p>
      <button type="button" onClick={() => location.reload()} className="mt-4 cursor-pointer underline underline-offset-4">Try again</button>
    </div>
  );
}
