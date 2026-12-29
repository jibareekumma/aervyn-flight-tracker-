

import "../css/Header.css"
import bellIcon from "/icons/bell_icon.png"
import { useProfile } from "../context/ProfileContext"
import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

const Header = function({ activeTabs, setActiveTabs } ){
    const { profileImg, profileName } = useProfile()
    const { user } = useAuth()
    const userName = profileName !== "User Name"
        ? profileName
        : user?.user_metadata?.full_name || "User"
    const today = new Date().toLocaleDateString('en-US', {
        weekday: 'long', 
        day: 'numeric',
        month: 'long'
    })

    const navigate = useNavigate();

    const handleAddBooking = function () {
        const section = document.getElementById("navigated-section")
        section?.scrollIntoView({ behavior: "smooth", block: "center" })
        section?.querySelector("select, input")?.focus({ preventScroll: true })
    }

    return <>
        
        
    <section className="user-detail-header">
        <div className="user-detail-header-text">
            <p>{today}</p>
            <h6>{userName}</h6>
        </div>
        <div className="user-detail-header-icons">

            <button type="button"
            className="add-booking-btn"
            onClick={handleAddBooking}
            aria-label="Add booking">
                <span className="add-booking-plus" aria-hidden="true">+</span>
                <span className="add-booking-label">Add booking</span>
            </button>
            
            <div className="bell-icon">
                <img src={bellIcon} alt="bell icon" loading="lazy" />
            </div>
            <img src={profileImg} alt="user-profile"
            className="user-profile-photo"
            loading="lazy"
            onClick = { () => navigate('/profile')}
            />
        </div>
    </section>
    <section className="grouped-navigation">
        <div className={`grouped-item item-flight 
        ${activeTabs === "flights" ? "active" : ""}`}
                onClick={() => setActiveTabs("flights")}>
        Flights</div>
        <div className={`grouped-item item-hotel
        ${activeTabs === "hotels" ? "active" : ""}`}
        onClick = {() => setActiveTabs("hotels")}>
            Hotels</div>
        <div className = {`grouped-item item-car
            ${activeTabs === "cars" ? "active" : ""}`}
            onClick = {() => setActiveTabs("cars")}>
            Cars</div>
    </section>
    
</>
   
}
export default Header