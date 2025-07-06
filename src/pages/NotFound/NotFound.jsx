import { Link } from "react-router-dom";
import { FiAlertTriangle } from "react-icons/fi";
import "./NotFound.css";

const NotFound = () => {
  return (
    <div className="notfound-container">
      <div className="notfound-card animate-pop">
        <div className="notfound-icon animate-bounce">
          <FiAlertTriangle size={60} color="#da1010" />
        </div>
        <h1>404</h1>
        <p>Sorry, the page you are looking for does not exist.</p>
        <Link to="/" className="notfound-btn">
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
