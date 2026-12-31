import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="gutters pt-32 sm:pt-44">
      <title>Page not found | Fish Bowl</title>
      <h1 className="type-title">Page not found</h1>
      <p className="mt-6"><Link to="/sessions" className="link">See all sessions</Link></p>
    </div>
  );
}
