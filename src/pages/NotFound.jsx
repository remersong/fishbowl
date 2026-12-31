import { Link } from "react-router";

export default function NotFound() {
  return (
    <>
      <title>Page not found | Fish Bowl</title>
      <h1>Page not found</h1>
      <p className="mt-6"><Link to="/sessions" className="underline underline-offset-4">See all sessions</Link></p>
    </>
  );
}
