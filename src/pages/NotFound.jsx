import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="not-found-container">
      <div className="not-found-card">
        <h1 className="not-found-title">404</h1>
        <h2 className="not-found-subtitle">Page not found</h2>
        <p className="not-found-text">
          Oops! The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="btn-primary">
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
