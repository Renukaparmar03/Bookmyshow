import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../../services/api';
import './MovieDetails.css';
import { Clock, Calendar, Video } from 'lucide-react';

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovieAndShows = async () => {
      try {
        const [movieRes, showsRes] = await Promise.all([
          api.get(`/movies/${id}`),
          api.get(`/shows/${id}`)
        ]);
        setMovie(movieRes.data);
        setShows(showsRes.data);
      } catch (error) {
        console.error('Error fetching details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovieAndShows();
  }, [id]);

  if (loading) return <div className="container loader-container"><div className="loader"></div></div>;
  if (!movie) return <div className="container empty-state"><h3>Movie not found</h3></div>;

  return (
    <div className="movie-details-page animate-fade-in">
      <div className="movie-backdrop" style={{ backgroundImage: `url(${movie.posterUrl})` }}>
        <div className="backdrop-overlay"></div>
      </div>
      
      <div className="container details-container">
        <div className="details-header">
          <div className="details-poster">
            <img src={movie.posterUrl} alt={movie.title} />
          </div>
          <div className="details-info">
            <h1>{movie.title}</h1>
            <p className="details-genre">{movie.genre} • {movie.language}</p>
            <div className="details-meta">
              <span><Clock size={18} /> {movie.duration} mins</span>
              <span><Calendar size={18} /> {new Date(movie.releaseDate).toLocaleDateString()}</span>
            </div>
            <div className="details-description">
              <h3>About the Movie</h3>
              <p style={{ whiteSpace: 'pre-line' }}>{movie.description}</p>
            </div>
          </div>
        </div>

        <div className="shows-section">
          <h2>Available Shows</h2>
          {shows.length === 0 ? (
            <div className="empty-shows glass-panel">No shows available for this movie right now.</div>
          ) : (
            <div className="shows-list">
              {shows.map((show) => (
                <div key={show._id} className="show-card glass-panel">
                  <div className="show-time">
                    <span className="time">{show.time}</span>
                    <span className="date">{show.date}</span>
                  </div>
                  <div className="show-screen">
                    <Video size={16} /> {show.screen}
                  </div>
                  <Link to={`/seats/${show._id}`} className="btn btn-primary book-btn">Select Seats</Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
