import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  return (
    <nav className="navbar glass-panel">
      <Link to="/" className="nav-brand">
        🏆 Sports Tournament Management
      </Link>
      <div className="nav-links">
        {token ? (
          <>
            <Link to="/tournaments" className="nav-link">Tournaments</Link>
            <Link to="/teams" className="nav-link">Teams</Link>
            <button onClick={handleLogout} className="btn btn-danger" style={{ padding: '0.4rem 1rem' }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="nav-link">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Header;
