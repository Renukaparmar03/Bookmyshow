import React, { useContext } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Film, LogOut } from 'lucide-react';
import './MainLayout.css';

const MainLayout = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <header className="main-header glass-panel">
        <div className="container main-header-content">
          <Link to="/" className="main-logo">
            <Film size={28} color="var(--primary)" />
            <h2>BookMyShow<span style={{color: 'var(--primary)'}}>Lite++</span></h2>
          </Link>
          <nav className="main-nav">
            {user ? (
              <>
                {user.role !== 'admin' && (
                  <Link to="/bookings" className="btn nav-btn">Bookings</Link>
                )}
                <button onClick={handleLogout} className="btn logout-btn">
                  <LogOut size={16} /> Logout
                </button>
                <Link to="/profile" className="user-greeting" style={{marginLeft: '0.5rem'}}>
                  Hi {user.role === 'admin' ? 'Admin' : ''}, {user.name}
                </Link>
              </>
            ) : (
              <>
                <Link to="/login" className="btn login-btn">Login</Link>
                <Link to="/register" className="btn btn-primary">Sign Up</Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <footer className="main-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} BookMyShow Lite++. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default MainLayout;
