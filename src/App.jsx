import { Navigate, Route, Routes } from "react-router-dom";

import Bookings from "./components/Bookings";
import Dashboard from "./components/Dashboard";
import Favorite from "./components/Favorite";
import Intro from "./components/Intro";
import Login from "./components/Login";
import Register from "./components/Register";
import UserProfile from "./components/UserProfile";
import CarResult from "./components/resultPages/CarResult";
import FlightResult from "./components/resultPages/FlightResult";
import HotelResult from "./components/resultPages/HotelResult";

import { useAuth } from "./context/AuthContext";
import { FavoritesProvider } from "./context/FavoriteContext";
import { ProfileProvider } from "./context/ProfileContext";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <main className="app-state" role="status" aria-live="polite">
        <span className="app-state__spinner" aria-hidden="true" />
        <p>Restoring your session…</p>
      </main>
    );
  }

  return user ? children : <Navigate to="/login" replace />;
}

function App() {
  const { loading } = useAuth();

  if (loading) {
    return (
      <main className="app-state" role="status" aria-live="polite">
        <span className="app-state__spinner" aria-hidden="true" />
        <p>Preparing your Aervyn experience…</p>
      </main>
    );
  }

  return (
    <ProfileProvider>
      <FavoritesProvider>
        <Routes>
          <Route path="/" element={<Intro />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/flightResult" element={<FlightResult />} />
          <Route path="/hotelResult" element={<HotelResult />} />
          <Route path="/carResult" element={<CarResult />} />
          <Route path="/favorite" element={<ProtectedRoute><Favorite /></ProtectedRoute>} />
          <Route path="/bookings" element={<ProtectedRoute><Bookings /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </FavoritesProvider>
    </ProfileProvider>
  );
}

export default App;
