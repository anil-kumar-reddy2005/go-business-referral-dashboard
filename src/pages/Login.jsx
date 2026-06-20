import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Cookies from 'js-cookie';
import { login } from '../services/api';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  // Redirect to dashboard if user is already authenticated
  useEffect(() => {
    const token = Cookies.get('jwt_token');
    if (token) {
      navigate('/', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    try {
      const response = await login(email, password);
      // Read token from response.data.token (with a fallback to response.data.data.token for backend alignment)
      const token = response.data.token || response.data.data?.token;

      if (token) {
        // Store JWT token in cookie
        Cookies.set('jwt_token', token, { expires: 7 }); // Expires in 7 days
        
        // Store user information for rendering in the Navbar if available
        const user = response.data.user || response.data.data?.user;
        if (user?.name) {
          localStorage.setItem('user_name', user.name);
        }
        localStorage.setItem('auth_type', 'api');

        // Navigate to home page
        navigate('/');
      } else {
        // If login failed on API, try demo fallback
        const existingUsersString = localStorage.getItem('registered_users');
        const users = existingUsersString ? JSON.parse(existingUsersString) : [];
        const matchedUser = users.find(
          u => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
        );

        if (matchedUser) {
          const demoToken = 'demo-jwt-token-' + btoa(email.trim().toLowerCase());
          Cookies.set('jwt_token', demoToken, { expires: 7 });
          localStorage.setItem('user_name', matchedUser.name);
          localStorage.setItem('auth_type', 'demo');
          navigate('/');
        } else {
          setErrorMsg(response.data?.message || 'Login failed. Please try again.');
        }
      }
    } catch (err) {
      console.error(err);
      // Fetch error message from API response
      const apiErrorMsg = err.response?.data?.message || 'Invalid email or password';
      
      // Fallback check in localStorage registered users
      const existingUsersString = localStorage.getItem('registered_users');
      const users = existingUsersString ? JSON.parse(existingUsersString) : [];
      const matchedUser = users.find(
        u => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
      );

      if (matchedUser) {
        const demoToken = 'demo-jwt-token-' + btoa(email.trim().toLowerCase());
        Cookies.set('jwt_token', demoToken, { expires: 7 });
        localStorage.setItem('user_name', matchedUser.name);
        localStorage.setItem('auth_type', 'demo');
        navigate('/');
      } else {
        setErrorMsg(apiErrorMsg);
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1 className="login-title">Go Business</h1>
          <p className="login-subtitle">Sign in to open your referral dashboard.</p>
        </div>

        {errorMsg && (
          <div className="login-error-alert" id="login-error">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="alert-icon">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span className="error-text">{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label className="form-label" htmlFor="email-input">Email</label>
            <input
              id="email-input"
              type="text"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password-input">Password</label>
            <input
              id="password-input"
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
            />
          </div>

          <button type="submit" className="btn-login-submit">
            Sign in
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'var(--primary)', fontWeight: '500' }}>
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;