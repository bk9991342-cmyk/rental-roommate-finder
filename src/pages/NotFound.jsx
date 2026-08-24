import { Link } from "react-router-dom";

function NotFound() {

  return (
    <main className="page">

      <div className="empty">

        <h1>
          404
        </h1>

        <h2>
          Page Not Found
        </h2>

        <Link
          to="/"
          className="btn primary"
        >
          Go Home
        </Link>

      </div>

    </main>
  );
}

export default NotFound;