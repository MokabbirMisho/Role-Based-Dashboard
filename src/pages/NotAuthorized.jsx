import { Link } from "react-router-dom";

export default function NotAuthorized() {
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-2">Not authorized</h2>
      <p className="mb-4">You don’t have permission to view this page.</p>
      <Link className="text-indigo-400 underline" to="/app/overview">
        Go to Overview
      </Link>
    </div>
  );
}
