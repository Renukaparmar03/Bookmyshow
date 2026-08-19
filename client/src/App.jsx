import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Login from './features/auth/Login/Login';
import Register from './features/auth/Register/Register';
import AdminDashboard from './features/admin/Dashboard/AdminDashboard';
import MovieList from './features/movies/MovieList/MovieList';
import MovieDetails from './features/movies/MovieDetails/MovieDetails';
import SeatSelection from './features/booking/SeatSelection/SeatSelection';
import BookingConfirmation from './features/booking/BookingConfirmation/BookingConfirmation';
import BookingHistory from './features/booking/BookingHistory/BookingHistory';
import UserProfile from './features/profile/UserProfile/UserProfile';
import AdminMovies from './features/admin/AdminMovies/AdminMovies';
import AdminShows from './features/admin/AdminShows/AdminShows';
import AdminLayout from './layouts/AdminLayout';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<MovieList />} />
        <Route path="movies/:id" element={<MovieDetails />} />
        <Route path="seats/:showId" element={<SeatSelection />} />
        <Route path="booking/:bookingId" element={<BookingConfirmation />} />
        <Route path="bookings" element={<BookingHistory />} />
        <Route path="profile" element={<UserProfile />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="movies" element={<AdminMovies />} />
        <Route path="shows" element={<AdminShows />} />
      </Route>
    </Routes>
  );
}

export default App;
