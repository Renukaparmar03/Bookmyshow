import React, { useContext } from 'react';
import { AuthContext } from '../../../context/AuthContext';
import { Link } from 'react-router-dom';
import { User, Mail, Shield, Ticket } from 'lucide-react';
import './UserProfile.css';

const UserProfile = () => {
  const { user } = useContext(AuthContext);

  if (!user) return <div className="container empty-state"><h3>Please log in</h3></div>;

  return (
    <div className="container profile-container animate-fade-in">
      <div className="profile-card glass-panel">
        <div className="profile-header">
          <div className="avatar">
            <User size={48} />
          </div>
          <h2>{user.name}</h2>
          <span className={`role-badge ${user.role}`}>{user.role}</span>
        </div>
        
        <div className="profile-details">
          <div className="detail-item">
            <Mail className="text-muted" size={20} />
            <div>
              <small>Email</small>
              <p>{user.email}</p>
            </div>
          </div>
          <div className="detail-item">
            <Shield className="text-muted" size={20} />
            <div>
              <small>Account Type</small>
              <p style={{textTransform: 'capitalize'}}>{user.role}</p>
            </div>
          </div>
        </div>

        <div className="profile-actions">
          <Link to="/bookings" className="btn btn-primary">
            <Ticket size={18} /> My Bookings
          </Link>
          {user.role === 'admin' && (
            <Link to="/admin" className="btn" style={{background: 'rgba(255,255,255,0.1)'}}>
              Admin Dashboard
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
