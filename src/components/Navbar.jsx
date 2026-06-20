import { Link, useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';

function Navbar() {
  const navigate = useNavigate();
  
  // Retrieve user name from localStorage, fallback to "Admin User"
  const userName = localStorage.getItem('user_name') || 'Admin User';
  const userInitial = userName.trim().charAt(0).toUpperCase();
  const authType = localStorage.getItem('auth_type');

  const handleLogout = () => {
    Cookies.remove('jwt_token');
    localStorage.removeItem('user_name');
    localStorage.removeItem('auth_type');
    navigate('/login');
  };

  return (
    <nav className="navbar" aria-label="Main Navigation">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-logo">Go</span> Business
        </Link>
        
        <div className="navbar-nav">
          <Link to="/" className="navbar-link">
            Home
          </Link>
          
          <div className="navbar-user-section">
            {authType === 'demo' && (
              <span className="demo-account-indicator" style={{
                fontSize: '0.8125rem',
                color: 'var(--amber)',
                backgroundColor: 'rgba(245, 158, 11, 0.12)',
                padding: '0.25rem 0.625rem',
                borderRadius: '999px',
                border: '1px solid rgba(245, 158, 11, 0.25)',
                marginRight: '0.75rem',
                whiteSpace: 'nowrap'
              }}>
                Logged in using demo account
              </span>
            )}
            <div className="user-avatar" title={userName}>
              {userInitial}
            </div>
            <span className="user-name">{userName}</span>
            <button className="btn-logout" onClick={handleLogout}>
              Log out
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
