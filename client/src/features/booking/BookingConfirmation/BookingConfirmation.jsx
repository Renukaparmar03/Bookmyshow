import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../../services/api';
import { CheckCircle, Calendar, Clock, MapPin } from 'lucide-react';
import './BookingConfirmation.css';

const BookingConfirmation = () => {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        // We will fetch from user bookings and filter by ID
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const { data } = await api.get(`/bookings/${userInfo._id}`);
        const found = data.find(b => b._id === bookingId);
        setBooking(found);
      } catch (err) {
        console.error('Failed to fetch booking', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBooking();
  }, [bookingId]);

  if (loading) return <div className="container loader-container"><div className="loader"></div></div>;
  if (!booking) return <div className="container empty-state"><h3>Booking not found.</h3></div>;

  return (
    <div className="container booking-confirmation-container animate-fade-in">
      <div className="success-header">
        <CheckCircle size={64} color="var(--success)" />
        <h2>Booking Confirmed!</h2>
        <p>Your tickets have been successfully booked.</p>
      </div>

      <div className="ticket-card glass-panel">
        <div className="ticket-header">
          <h3>{booking.show.movie.title}</h3>
        </div>
        <div className="ticket-body">
          <div className="ticket-info">
            <div className="info-item">
              <Calendar size={18} />
              <div>
                <small>Date</small>
                <p>{booking.show.date}</p>
              </div>
            </div>
            <div className="info-item">
              <Clock size={18} />
              <div>
                <small>Time</small>
                <p>{booking.show.time}</p>
              </div>
            </div>
            <div className="info-item">
              <MapPin size={18} />
              <div>
                <small>Screen</small>
                <p>{booking.show.screen}</p>
              </div>
            </div>
          </div>

          <div className="ticket-seats">
            <small>Seats</small>
            <p>{booking.seats.map(s => s.seatNumber).join(', ')}</p>
          </div>
          
          <div className="ticket-total">
            <small>Total Paid</small>
            <p>₹{booking.totalAmount}</p>
          </div>
        </div>
        <div className="ticket-footer">
          <p>Booking ID: {booking._id}</p>
        </div>
      </div>

      <div className="actions">
        <Link to="/bookings" className="btn btn-primary">View All Bookings</Link>
        <Link to="/" className="btn" style={{background: 'rgba(255,255,255,0.1)'}}>Return Home</Link>
      </div>
    </div>
  );
};

export default BookingConfirmation;
