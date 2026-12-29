


import { useState, useEffect } from "react";
import { apiRequest } from "../lib/api";



import flightImage from "/photos/flight_booking_img.jpeg"
import hotelImage from "/photos/hotel_booking_image.jpeg"
import carImage from "/photos/car_image_booking.jpeg"

import bookingIcon2 from "/icons/booking_icon2.png"
import locationIcon from "/icons/location.png"

// Sidebar icons (same set used in Dashboard.jsx)
import mainIcon from "/icons/main-icon.png"
import homeIcon from "/icons/home_icon.png"
import favoriteIcon from "/icons/favorite_icon.png"
import profileIcon from "/icons/profile_icon 2.png"
import calendarIcon from "/icons/bell_icon.png"
import settingsIcon from "/icons/spin-rotate.png"

import "../css/Bookings.css"
import { useNavigate } from "react-router-dom";

const Bookings = () => {
  const [filter, setFilter] = useState("all");

  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("Loading bookings...");

  useEffect(function () {
    apiRequest("/api/bookings/")
      .then(function (data) {
        setBookings(data);
        setMessage(data.length ? "" : "You have no bookings yet.");
      })
      .catch(function (error) { setMessage(error.message) });
  }, []);

  const cancelBooking = async function (id) {
    if (!window.confirm("Cancel this booking?")) return;
    try {
      const updated = await apiRequest(`/api/bookings/${id}/cancel/`, { method: "POST" });
      setBookings(function (items) { return items.map(item => item.id === id ? updated : item) });
    } catch (error) {
      window.alert(error.message);
    }
  };

  const images = { flight: flightImage, hotel: hotelImage, car: carImage };
  const shown = bookings.filter(item => filter === "all" || `${item.kind}s` === filter);
  return (
    <>
      <aside className="desktop-sidebar">
        <div className="sidebar-top">
          <img src={mainIcon}
            alt="logo" className="sidebar-logo" />
        </div>
        <div className="sidebar-icons">

          <div className="sidebar-icon"
          onClick = {() => navigate('/dashboard')}
          >
            <img src={homeIcon} alt="home" />
          </div>

          <div className="sidebar-icon active"
          onClick = {() => navigate('/bookings')}
          >
            <img src={bookingIcon2} alt="bookings" />
          </div>

          <div className="sidebar-icon">
            <img src={calendarIcon} alt="calendar" />
          </div>

          <div className="sidebar-icon"
          onClick = {() => navigate('/favorite')}
          >
            <img src={favoriteIcon} alt="favorites" />
          </div>

          <div className="sidebar-icon"
          onClick = {() => navigate('/profile')}
          >
            <img src={profileIcon} alt="profile" />
          </div>

        </div>
        <div className="sidebar-bottom">
          <div className="sidebar-icon">
            <img src={settingsIcon} alt="settings" />
          </div>
        </div>
      </aside>

      <div className="booking-page">

        <div className="booking-header">
          <img src={bookingIcon2}
            alt="Booking icon" />
          <h1 className="brand">
            My Bookings</h1>

        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All Bookings
          </button>
          <button
            className={filter === "flights" ? "active" : ""}
            onClick={() => setFilter("flights")}
          >
            Flights
          </button>
          <button
            className={filter === "hotels" ? "active" : ""}
            onClick={() => setFilter("hotels")}
          >
            Hotels
          </button>
          <button
            className={filter === "cars" ? "active" : ""}
            onClick={() => setFilter("cars")}
          >
            Cars
          </button>
        </div>

        <section className="trip-section">
          <div className="section-header">
            <h3>Your Trips</h3>
            <span className="badge">{shown.length}</span>
          </div>

          {message && <p>{message}</p>}

          {shown.map(function (item) {
            const info = item.details;
            const isFlight = item.kind === "flight";
            return (
              <div className={`trip-card ${isFlight ? "flight-card" : "hotel-card"}`} key={item.id}>
                <div className="container">
                  <img src={info.image || images[item.kind]} alt={item.kind} loading="lazy" />
                  <div className="trip-container">
                    <div className="card-header">
                      <span className="trip-type">{item.kind}</span>
                      <span className="price">${Number(item.total)}</span>
                    </div>
                    <h4>{isFlight ? `${info.originCity} → ${info.destinationCity}` : info.name}</h4>
                    <div className="trip-meta">
                      <span>{item.start_date}{item.end_date ? ` to ${item.end_date}` : ""} - {item.guests} {isFlight ? "Passenger" : "Guest"}</span>
                    </div>
                    {isFlight ? (
                      <div className="route-details">
                        <div className="airport">
                          <span className="code">{info.originAirportCode}</span>
                          <span className="time">{info.departureTime}</span>
                          <span className="city">{info.originCity}</span>
                        </div>
                        <div className="route-line">
                          <span className="stops">Nonstop</span>
                        </div>
                        <div className="airport">
                          <span className="code">{info.destinationAirportCode}</span>
                          <span className="time">{info.arrivalTime}</span>
                          <span className="city">{info.destinationCity}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="card-info-container">
                        <img src={locationIcon} alt="Location Icon" loading="lazy" id="card-info-icon" />
                        <p>{info.address || info.pickupLocation}</p>
                      </div>
                    )}
                  </div>
                </div>
                <div className="card-footer">
                  <span className="ref">{item.reference}</span>
                  <span className="class">{item.status === "cancelled" ? "Cancelled" : info.cabinClass || info.selectedRoom?.name || info.type}</span>
                  {item.status !== "cancelled" && <button className="cancel-btn" onClick={() => cancelBooking(item.id)}>Cancel</button>}
                </div>
              </div>
            );
          })}
        </section>

        <nav>
                    <div className = 'nav-container'>
                   <img src = {homeIcon} alt="House icon"
                   title = "Go back home" className='nav-home'
                   onClick = {() => navigate('/dashboard')}
                   />
                   <p>Home</p>
                   </div>
        
                    <div className = 'nav-container'
                    onClick = {() => navigate('/bookings')}
                    >
                   <img src = {bookingIcon2} alt="Search icon"
                   title = "Book a Hotel/Cars/Destination" 
                   className='nav-search'
                   
                   />
                   <p>Bookings</p>
                   </div>
        
                    <div className = 'nav-container'
                    onClick = { () => navigate('/favorite') }
                    >
                   <img src = {favoriteIcon} alt="Favourite icon"
                   title = "Favorite Flights" className='nav-favorite'
                   
                   />
                   <p>Favorites</p>
                   </div>
        
                    <div className = 'nav-container'>
                   <img src = {profileIcon} alt="Profile icon"
                   title = "Edit Profile" className='nav-profile'
                   onClick = {() => navigate('/profile')}
                   />
                   <p>Profile</p>
                   </div>
                </nav>
      </div>
    </>
  );
};

export default Bookings;