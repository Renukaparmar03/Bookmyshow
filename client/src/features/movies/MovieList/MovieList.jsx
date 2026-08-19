import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../../services/api';
import './MovieList.css';
import { Clock, Globe, ChevronRight } from 'lucide-react';

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const { data } = await api.get('/movies');
        setMovies(data);
      } catch (err) {
        console.error('Failed to fetch movies', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  if (loading) {
    return <div className="container loader-container"><div className="loader"></div></div>;
  }

  return (
    <div className="movie-list-page animate-fade-in">
      {/* Top Hero Poster Carousel */}
      {movies.length > 0 && (
        <section className="hero-section">
          <div className="hero-carousel">
            {movies.slice(0, 5).map(movie => (
              <div className="hero-slide" key={`hero-${movie._id}`}>
                <div className="hero-backdrop" style={{ backgroundImage: `url(${movie.posterUrl})` }}></div>
                <div className="hero-content">
                  <img src={movie.posterUrl} alt={movie.title} className="hero-poster" />
                  <div className="hero-info">
                    <h2>{movie.title}</h2>
                    <p className="hero-meta">{movie.genre} &bull; {movie.duration}m &bull; {movie.language}</p>
                    <p className="hero-desc">{movie.description.length > 150 ? movie.description.substring(0, 150) + '...' : movie.description}</p>
                    <Link to={`/movies/${movie._id}`} className="btn btn-primary mt-3">Book Tickets</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Movies Section Below */}
      <section className="container now-showing-section">
        <div className="section-header">
          <h2>Recommended Movies</h2>
          <span className="view-all">View All <ChevronRight size={16} /></span>
        </div>

        {movies.length === 0 ? (
          <p className="text-muted">No movies currently showing.</p>
        ) : (
          <div className="movies-grid">
            {movies.map(movie => (
              <div key={movie._id} className="movie-card">
                <div className="card-img-wrapper">
                  <img src={movie.posterUrl} alt={movie.title} className="movie-img" />
                </div>
                <div className="movie-info">
                  <h3>{movie.title}</h3>
                  <p className="movie-genre">{movie.genre}</p>
                  
                  <div className="movie-meta">
                    <span><Clock size={14}/> {movie.duration} min</span>
                    <span><Globe size={14}/> {movie.language}</span>
                  </div>

                  <Link to={`/movies/${movie._id}`} className="btn w-100 mt-2 btn-secondary">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default MovieList;
