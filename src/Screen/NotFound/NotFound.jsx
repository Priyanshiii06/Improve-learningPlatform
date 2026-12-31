
import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <div className="notfound-page">
      <div className="notfound-content">
        <h1>4<span>0</span>4</h1>

        <h2>Oops! Page Not Found</h2>

        <p>
          The page you are looking for might have been removed,
          renamed, or is temporarily unavailable.
        </p>

        <Link to="/" className="notfound-button">
          Back to Home →
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
