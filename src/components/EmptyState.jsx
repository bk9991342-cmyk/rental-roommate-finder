import { Link } from "react-router-dom";

function EmptyState({
  icon = "📭",
  title = "Nothing Found",
  message = "There is nothing to display right now.",
  buttonText,
  buttonLink = "/",
}) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">{icon}</div>

      <h2>{title}</h2>

      <p>{message}</p>

      {buttonText && (
        <Link to={buttonLink} className="btn btn-primary">
          {buttonText}
        </Link>
      )}
    </div>
  );
}

export default EmptyState;