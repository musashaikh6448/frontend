import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

/**
 * Top navigation bar with mobile sidebar toggle, user greeting, and logout action.
 */
function Navbar({ onToggleSidebar }) {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const displayName = user?.fullName || user?.name || user?.email || 'User';

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="menu-toggle-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle navigation menu"
        >
          &#9776;
        </button>
        <Link to="/dashboard" className="navbar-brand">
          <span className="brand-dot" />
          Student Management System
        </Link>
      </div>

      <div className="navbar-right">
        <span className="navbar-user">Hello, {displayName}</span>
        <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;
