import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../../services/api';
import './AdminDashboard.css';
import { Film, Calendar, PlusCircle, ArrowRight } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ movies: 0, shows: 0 });
  const [recentMovies, setRecentMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [moviesRes, showsRes] = await Promise.all([
          api.get('/admin/movies'),
          api.get('/admin/shows')
        ]);
        setStats({
          movies: moviesRes.data.length,
          shows: showsRes.data.length
        });
        
        // Just show last 4 movies for recent
        setRecentMovies(moviesRes.data.slice(-4).reverse());
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="loader"></div>;

  return (
    <div className="dashboard-wrapper animate-fade-in">
      {/* Summary Cards */}
      <div className="summary-grid">
        <div className="summary-card">
          <div className="summary-icon movies-icon">
            <Film size={28} />
          </div>
          <div className="summary-info">
            <h4>Total Movies</h4>
            <p>{stats.movies}</p>
          </div>
        </div>
        
        <div className="summary-card">
          <div className="summary-icon shows-icon">
            <Calendar size={28} />
          </div>
          <div className="summary-info">
            <h4>Total Shows</h4>
            <p>{stats.shows}</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <Link to="/admin/movies?action=new" className="btn btn-primary"><PlusCircle size={18}/> Add Movie</Link>
        <Link to="/admin/shows?action=new" className="btn btn-secondary"><PlusCircle size={18}/> Add Show</Link>
      </div>

      {/* Recent Activity */}
      <div className="recent-section">
        <div className="section-header-admin">
          <h3>Recent Movies</h3>
          <Link to="/admin/movies" className="view-all-link">View All <ArrowRight size={16}/></Link>
        </div>
        
        {recentMovies.length === 0 ? (
          <p className="text-muted">No movies added yet.</p>
        ) : (
          <div className="recent-movies-grid">
            {recentMovies.map(movie => (
              <div key={movie._id} className="recent-movie-card">
                <img src={movie.posterUrl} alt={movie.title} />
                <div className="recent-movie-info">
                  <h5>{movie.title}</h5>
                  <span>{movie.genre}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
