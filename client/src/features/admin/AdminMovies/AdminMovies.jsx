import React, { useState, useEffect } from 'react';
import api from '../../../services/api';
import './AdminMovies.css';
import { PlusCircle, Search, Clock, Globe } from 'lucide-react';

const AdminMovies = () => {
  const [movies, setMovies] = useState([]);
  const [movieForm, setMovieForm] = useState({ title: '', description: '', language: '', genre: '', duration: '', posterUrl: '', releaseDate: '', cast: '' });
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const { data } = await api.get('/admin/movies');
      setMovies(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleMovieSubmit = async (e) => {
    e.preventDefault();
    try {
      // Backend schema doesn't have cast, so we append it to the description
      const payload = { ...movieForm };
      if (payload.cast) {
        payload.description = `${payload.description}\n\nCast: ${payload.cast}`;
      }
      await api.post('/admin/movies', payload);
      setMessage('Movie added successfully!');
      setIsError(false);
      setMovieForm({ title: '', description: '', language: '', genre: '', duration: '', posterUrl: '', releaseDate: '', cast: '' });
      fetchMovies();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to create movie.');
      setIsError(true);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <div className="admin-movies-page animate-fade-in">
      <div className="admin-page-header">
        <div className="header-actions">
          <button className="btn btn-primary"><PlusCircle size={18}/> Add Movie</button>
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
          <h3>Add New Movie</h3>
          <form onSubmit={handleMovieSubmit} className="movie-form">
            <div className="form-group">
              <label>Title</label>
              <input type="text" required value={movieForm.title} onChange={e => setMovieForm({...movieForm, title: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea required rows="3" value={movieForm.description} onChange={e => setMovieForm({...movieForm, description: e.target.value})}></textarea>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Genre</label>
                <input type="text" required placeholder="Action, Drama" value={movieForm.genre} onChange={e => setMovieForm({...movieForm, genre: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Language</label>
                <input type="text" required value={movieForm.language} onChange={e => setMovieForm({...movieForm, language: e.target.value})} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Duration (mins)</label>
                <input type="number" required value={movieForm.duration} onChange={e => setMovieForm({...movieForm, duration: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Release Date</label>
                <input type="date" required value={movieForm.releaseDate} onChange={e => setMovieForm({...movieForm, releaseDate: e.target.value})} />
              </div>
            </div>
            <div className="form-group">
              <label>Cast (Comma separated)</label>
              <input type="text" placeholder="Actor 1, Actor 2" value={movieForm.cast} onChange={e => setMovieForm({...movieForm, cast: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Poster URL</label>
              <input type="url" required placeholder="https://..." value={movieForm.posterUrl} onChange={e => setMovieForm({...movieForm, posterUrl: e.target.value})} />
            </div>
            <button type="submit" className="btn btn-primary mt-2">Submit Movie</button>
          </form>
        </div>

        {/* List Section */}
        <div className="admin-panel list-panel">
          <div className="panel-header">
            <h3>Movie List</h3>
            <div className="search-box">
              <Search size={16} />
              <input type="text" placeholder="Search..." />
            </div>
          </div>
          
          <div className="movies-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Movie</th>
                  <th>Genre</th>
                  <th>Duration</th>
                  <th>Language</th>
                  <th>Release</th>
                </tr>
              </thead>
              <tbody>
                {movies.map(movie => (
                  <tr key={movie._id}>
                    <td>
                      <div className="table-movie-cell">
                        <img src={movie.posterUrl} alt={movie.title} />
                        <span className="fw-600">{movie.title}</span>
                      </div>
                    </td>
                    <td>{movie.genre}</td>
                    <td><Clock size={14}/> {movie.duration}m</td>
                    <td><Globe size={14}/> {movie.language}</td>
                    <td>{new Date(movie.releaseDate).toLocaleDateString()}</td>
                  </tr>
                ))}
                {movies.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center text-muted py-4">No movies in database.</td>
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

export default AdminMovies;
