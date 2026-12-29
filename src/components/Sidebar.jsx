

import { useNavigate } from "react-router-dom"

import mainIcon from "/icons/main-icon.png"
import homeIcon from "/icons/home_icon.png"
import bookingIcon2 from "/icons/booking_icon2.png"
import calendarIcon from "/icons/bell_icon.png"
import favoriteIcon from "/icons/favorite_icon.png"
import profileIcon from "/icons/profile_icon 2.png"
import settingsIcon from "/icons/spin-rotate.png"

import "../css/Sidebar.css"

const Sidebar = function ({ active }) {
    const navigate = useNavigate();

    const sidebarItems = [
        {
            name: "dashboard",
            icon: homeIcon,
            alt: "home",
            path: "/dashboard",
            title: 'Dashboard'
        },
        {
            name: "bookings",
            icon: bookingIcon2,
            alt: "bookings",
            path: "/bookings",
            title: 'Bookings'
        },
        {
            name: "calendar",
            icon: calendarIcon,
            alt: "calendar",
            path: null,
            title: 'Notifications'
        },
        {
            name: "favorite",
            icon: favoriteIcon,
            alt: "favorites",
            path: "/favorite",
            title: 'Favorites'
        },
        {
            name: "profile",
            icon: profileIcon,
            alt: "profile",
            path: "/profile",
            title: 'Profile'
        }
    ]

    return (
        <aside className="desktop-sidebar">
            <div className="sidebar-top">
                <img src={mainIcon} alt="logo" className="sidebar-logo" />
            </div>

            <div className="sidebar-icons">
                {sidebarItems.map((item) => (
                    <div
                        key={item.name}
                        className={`sidebar-icon ${active === item.name ? "active" : ""}`}
                        onClick={() => item.path && navigate(item.path)}
                        title={item.title}
                    >
                        <img src={item.icon} alt={item.alt} />
                    </div>
                ))}
            </div>

            <div className="sidebar-bottom">
                <div className="sidebar-icon">
                    <img src={settingsIcon} alt="settings" />
                </div>
            </div>
        </aside>
    )
}

export default Sidebar;