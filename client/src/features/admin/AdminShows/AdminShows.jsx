import React, { useState, useEffect } from 'react';
import api from '../../../services/api';
import '../AdminMovies/AdminMovies.css'; // Reuse form/panel layout css
import { PlusCircle, Calendar, Video, Users } from 'lucide-react';

const AdminShows = () => {
  const [movies, setMovies] = useState([]);
  const [shows, setShows] = useState([]);
  const [showForm, setShowForm] = useState({ movieId: '', date: '', time: '', screen: '' });
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    fetchMovies();
    fetchShows();
  }, []);

  const fetchMovies = async () => {
    try {
      const { data } = await api.get('/admin/movies');
      setMovies(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchShows = async () => {
    try {
      const { data } = await api.get('/admin/shows');
      setShows(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleShowSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/shows', showForm);
      setMessage('Show scheduled successfully! 30 seats generated.');
      setIsError(false);
      setShowForm({ movieId: '', date: '', time: '', screen: '' });
      fetchShows();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to create show.');
      setIsError(true);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <div className="admin-movies-page animate-fade-in">
      <div className="admin-page-header">
        <div className="header-actions">
          <button className="btn btn-secondary"><PlusCircle size={18}/> Add Show</button>
        </div>
      </div>

      {message && (
        <div className={`alert ${isError ? 'alert-error' : 'alert-success'} mb-3`}>
          {message}
        </div>
      )}

      <div className="admin-movies-content">
        {/* Form Section */}
        <div className="admin-panel form-panel">
          <h3>Schedule Show</h3>
          <form onSubmit={handleShowSubmit} className="movie-form">
            <div className="form-group">
              <label>Select Movie</label>
              <select required value={showForm.movieId} onChange={e => setShowForm({...showForm, movieId: e.target.value})}>
                <option value="">-- Choose Movie --</option>
                {movies.map(m => (
                  <option key={m._id} value={m._id}>{m.title}</option>
                ))}
              </select>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Date</label>
                <input type="date" required value={showForm.date} onChange={e => setShowForm({...showForm, date: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Time</label>
                <input type="time" required value={showForm.time} onChange={e => setShowForm({...showForm, time: e.target.value})} />
              </div>
            </div>
            <div className="form-group">
              <label>Screen</label>
              <input type="text" required placeholder="IMAX 1, Screen A..." value={showForm.screen} onChange={e => setShowForm({...showForm, screen: e.target.value})} />
            </div>
            
            <div className="alert mt-2" style={{background: 'rgba(59, 130, 246, 0.1)', color: '#60a5fa', fontSize: '0.85rem', padding: '1rem'}}>
              <strong>Note:</strong> Total seats are fixed to 30. The backend will automatically generate them.
            </div>

            <button type="submit" className="btn btn-primary mt-2">Create Show</button>
          </form>
        </div>

        {/* List Section */}
        <div className="admin-panel list-panel">
          <div className="panel-header">
            <h3>Scheduled Shows</h3>
          </div>
          
          <div className="movies-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Movie</th>
                  <th>Date & Time</th>
                  <th>Screen</th>
                  <th>Capacity</th>
                </tr>
              </thead>
              <tbody>
                {shows.map(show => (
                  <tr key={show._id}>
                    <td className="fw-600" style={{color: 'white'}}>{show.movie?.title || 'Unknown'}</td>
                    <td>
                      <Calendar size={14}/> {show.date} <br/>
                      <Video size={14}/> {show.time}
                    </td>
                    <td>{show.screen}</td>
                    <td>
                      <Users size={14}/> 30 Total
                    </td>
                  </tr>
                ))}
                {shows.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center text-muted py-4">No shows scheduled.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminShows;
