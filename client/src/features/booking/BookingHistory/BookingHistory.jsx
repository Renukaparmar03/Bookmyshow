import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../../context/AuthContext';
import api from '../../../services/api';
import './BookingHistory.css';
import { Ticket } from 'lucide-react';

const BookingHistory = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await api.get(`/bookings/${user._id}`);
        setBookings(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (user) {
      fetchBookings();
    }
  }, [user]);

  if (loading) return <div className="container loader-container"><div className="loader"></div></div>;

  return (
    <div className="container booking-history-container animate-fade-in">
      <div className="section-header">
        <h2>My Bookings</h2>
        <p>View your past and upcoming movie tickets</p>
      </div>

      {bookings.length === 0 ? (
        <div className="empty-state glass-panel">
          <Ticket size={48} color="var(--text-muted)" style={{margin: '0 auto 1rem'}} />
          <h3>No bookings yet</h3>
          <p>You haven't booked any movies yet.</p>
        </div>
      ) : (
        <div className="bookings-list">
          {bookings.map(booking => {
            const movie = booking.show?.movie;
            if (!movie) return null; // Skip orphaned bookings if show/movie was deleted
            return (
              <div key={booking._id} className="booking-list-item glass-panel">
                <div className="booking-movie-img">
                  <img src={movie.posterUrl || 'https://placehold.co/100x150'} alt={movie.title || 'Unknown'} />
                </div>
                <div className="booking-details">
                  <h3>{movie.title || 'Unknown Movie'}</h3>
                  <p className="text-muted">{booking.show?.date || 'N/A'} | {booking.show?.time || 'N/A'} | {booking.show?.screen || 'N/A'}</p>
                  <div className="seats-tag">
                    Seats: {booking.seats.map(s => s?.seatNumber).join(', ')}
                  </div>
                </div>
                <div className="booking-price">
                  <span className="price">₹{booking.totalAmount}</span>
                  <span className={`status ${booking.status}`}>{booking.status}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default BookingHistory;
