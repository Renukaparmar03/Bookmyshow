import React, { useContext, useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, Film, Calendar, LogOut, Menu, X, User } from 'lucide-react';
import './AdminLayout.css';

const AdminLayout = () => {
  const { user, dispatch } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    navigate('/login');
  };

  const getPageTitle = () => {
    if (location.pathname === '/admin') return 'Dashboard';
    if (location.pathname.includes('/movies')) return 'Movies Management';
    if (location.pathname.includes('/shows')) return 'Shows Management';
    return 'Admin';
  };

  if (!user || user.role !== 'admin') {
    return <div className="container mt-5"><h3>Access Denied. Admins only.</h3></div>;
  }

  return (
    <div className="admin-layout">
      {/* Sidebar Overlay for Mobile */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>}

      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <Film size={24} color="var(--primary)" />
          <h2>Admin<span>Panel</span></h2>
        </div>

        <nav className="sidebar-nav">
          <Link to="/admin" className={`nav-link ${location.pathname === '/admin' ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
            <LayoutDashboard size={20} /> Dashboard
          </Link>
          <Link to="/admin/movies" className={`nav-link ${location.pathname.includes('/movies') ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
            <Film size={20} /> Movies
          </Link>
          <Link to="/admin/shows" className={`nav-link ${location.pathname.includes('/shows') ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
            <Calendar size={20} /> Shows
          </Link>
          <button className="nav-link text-danger mt-auto" onClick={handleLogout} style={{ border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left', width: '100%', fontFamily: 'inherit', fontSize: '1rem' }}>
            <LogOut size={20} /> Logout
          </button>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="admin-main">
        <header className="admin-topbar">
          <div className="topbar-left">
            <button className="menu-btn" onClick={() => setSidebarOpen(true)}>
              <Menu size={24} />
            </button>
            <h2 className="page-title">{getPageTitle()}</h2>
          </div>
          <div className="topbar-right">
            <div className="admin-profile">
              <User size={18} />
              <span>{user.name}</span>
            </div>
          </div>
        </header>
        
        <div className="admin-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
