import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../../services/api';
import { AuthContext } from '../../../context/AuthContext';
import './SeatSelection.css';
import { Lock, CheckCircle, AlertCircle } from 'lucide-react';

const SeatSelection = () => {
  const { showId } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [seats, setSeats] = useState([]);
  const [selectedSeatIds, setSelectedSeatIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isLocking, setIsLocking] = useState(false);
  const [lockExpiresAt, setLockExpiresAt] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    fetchSeats();
    // Poll seats every 30 seconds to catch expired locks
    const interval = setInterval(fetchSeats, 30000);
    return () => clearInterval(interval);
  }, [showId]);

  useEffect(() => {
    if (lockExpiresAt) {
      const timer = setInterval(() => {
        const remaining = Math.floor((new Date(lockExpiresAt).getTime() - new Date().getTime()) / 1000);
        if (remaining <= 0) {
          clearInterval(timer);
          setLockExpiresAt(null);
          setTimeLeft(0);
          setSelectedSeatIds([]);
          setError('Seat lock expired. Please select again.');
          fetchSeats();
        } else {
          setTimeLeft(remaining);
        }
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [lockExpiresAt]);

  const fetchSeats = async () => {
    try {
      const { data } = await api.get(`/seats/${showId}`);
      setSeats(data);
    } catch (err) {
      setError('Failed to load seats');
    } finally {
      setLoading(false);
    }
  };

  const toggleSeat = (seat) => {
    if (lockExpiresAt) return; // Can't change selection while locked
    if (seat.status !== 'available') return;
    
    setError('');
    setSelectedSeatIds(prev => 
      prev.includes(seat._id) ? prev.filter(id => id !== seat._id) : [...prev, seat._id]
    );
  };

  const handleLockSeats = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setIsLocking(true);
    setError('');
    try {
      const { data } = await api.post('/seats/lock', { showId, seatIds: selectedSeatIds });
      setLockExpiresAt(data.lockedUntil);
      fetchSeats(); // Refresh seats to show them as locked by us
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to lock seats. They might be taken.');
      fetchSeats(); // Refresh in case someone else locked them
      setSelectedSeatIds([]);
    } finally {
      setIsLocking(false);
    }
  };

  const handleBookNow = async () => {
    try {
      const { data } = await api.post('/book', { showId, seatIds: selectedSeatIds });
      navigate(`/booking/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed.');
    }
  };

  const selectedSeatsData = seats.filter(s => selectedSeatIds.includes(s._id));
  const totalPrice = selectedSeatsData.reduce((acc, curr) => acc + curr.price, 0);

  if (loading) return <div className="container loader-container"><div className="loader"></div></div>;

  return (
    <div className="container seat-selection-container animate-fade-in">
      <h2>Select Your Seats</h2>
      
      {error && <div className="alert alert-error"><AlertCircle size={18}/> {error}</div>}

      <div className="seat-legend glass-panel">
        <div className="legend-item"><div className="seat-box available standard"></div> Standard (₹150)</div>
        <div className="legend-item"><div className="seat-box available premium"></div> Premium (₹180)</div>
        <div className="legend-item"><div className="seat-box available vip"></div> VIP (₹200)</div>
        <div className="legend-item"><div className="seat-box selected"></div> Selected</div>
        <div className="legend-item"><div className="seat-box booked"></div> Booked/Locked</div>
      </div>

      <div className="screen-indicator">
        <div className="screen-line"></div>
        <p>SCREEN</p>
      </div>

      <div className="seats-grid">
        {seats.map((seat) => {
          let seatClass = 'seat available';
          if (seat.seatNumber <= 10) seatClass += ' standard';
          else if (seat.seatNumber <= 20) seatClass += ' premium';
          else seatClass += ' vip';

          if (seat.status === 'booked' || (seat.status === 'locked' && seat.lockedBy !== user?._id)) {
            seatClass = 'seat booked';
          }
          
          if (selectedSeatIds.includes(seat._id)) {
            seatClass = 'seat selected';
          }
          
          if (seat.status === 'locked' && seat.lockedBy === user?._id) {
            seatClass = 'seat selected locked-by-me';
          }

          return (
            <button 
              key={seat._id} 
              className={seatClass}
              onClick={() => toggleSeat(seat)}
              disabled={seat.status === 'booked' || (seat.status === 'locked' && seat.lockedBy !== user?._id) || lockExpiresAt}
            >
              {seat.seatNumber}
            </button>
          );
        })}
      </div>

      {selectedSeatIds.length > 0 && (
        <div className="booking-bar glass-panel">
          <div className="booking-summary">
            <h4>Selected Seats: {selectedSeatsData.map(s => s.seatNumber).join(', ')}</h4>
            <h3 className="total-price">Total: ₹{totalPrice}</h3>
          </div>
          
          <div className="booking-actions">
            {!lockExpiresAt ? (
              <button className="btn btn-primary" onClick={handleLockSeats} disabled={isLocking}>
                <Lock size={18}/> {isLocking ? 'Locking...' : 'Lock Seats to Continue'}
              </button>
            ) : (
              <>
                <div className="timer-badge">
                  Time Left: {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                </div>
                <button className="btn btn-success" onClick={handleBookNow}>
                  <CheckCircle size={18}/> Confirm & Pay
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SeatSelection;
