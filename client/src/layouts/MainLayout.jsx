import React, { useContext, useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Film, LogOut, Menu, X } from 'lucide-react';
import './MainLayout.css';

const MainLayout = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    navigate('/');
  };

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header className="main-header glass-panel">
        <div className="container main-header-content">
          <Link to="/" className="main-logo" onClick={closeMenu}>
            <Film size={28} color="var(--primary)" />
            <h2>BookMyShow<span style={{color: 'var(--primary)'}}>Lite++</span></h2>
          </Link>
          
          <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle Menu">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <nav className={`main-nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            {user ? (
              <>
                <Link to="/profile" className="user-greeting" onClick={closeMenu}>
                  Hi {user.role === 'admin' ? 'Admin' : ''}, {user.name}
                </Link>
                {user.role !== 'admin' && (
                  <Link to="/bookings" className="btn nav-btn" onClick={closeMenu}>Bookings</Link>
                )}
                <button onClick={handleLogout} className="btn logout-btn">
                  <LogOut size={16} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn login-btn" onClick={closeMenu}>Login</Link>
                <Link to="/register" className="btn btn-primary" onClick={closeMenu}>Sign Up</Link>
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
