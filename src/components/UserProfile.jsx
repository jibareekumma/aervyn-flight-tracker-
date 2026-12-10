

import { useState } from "react"
import { supabase } from "../lib/supabaseClient"

import pencilIcon from "/icons/pencil_icon.png"
import searchIcon from "/icons/search_icon.png"
import bookingIcon from "/icons/booking_icon.png"
import favoriteIcon from "/icons/favorite_icon.png"
import logoutIcon from "/icons/logout_icon.png"
import openIcon from "/icons/open_icon.png"
import homeIcon from "/icons/home_icon.png"
import bookingIcon2 from "/icons/booking_icon2.png"
import profileIcon from "/icons/profile_icon 2.png"

import Sidebar from "./Sidebar"
import EditProfile from "./EditProfile"
import "../css/UserProfile.css"
import { useNavigate } from "react-router-dom"
import { useProfile } from "../context/ProfileContext"

const UserProfile = function () {

    const navigate = useNavigate();
    const [showEditProfile, setShowEditProfile] = useState(false);

    const { profileImg, profileName, updateProfile } = useProfile();

    const handleLogOut = async () => {

        if (!supabase) {
            navigate('/login');
            return;
        }
        const { error } = await supabase.auth.signOut();
        if (!error) navigate('/login');
    }

    return <>
        <div className='profile-layout'>

            <Sidebar active="profile" />

            <div className='profile-container'>

                <div className="profile-header">
                    <h4>User Aervyn Profile</h4>
                </div>

                <div className="profile-details">
                    <div className="profile-image-container">
                        <div className="profile-avatar">
                            <img src={profileImg}
                                alt="User profile photo"
                                loading="lazy" />
                            <div className='icon-container'
                                onClick={() => setShowEditProfile(true)}
                            >
                                <img src={pencilIcon}
                                    alt="Icon of pencil" loading='lazy' />
                            </div>
                        </div>
                    </div>
                    <h4>{profileName}</h4>
                    <p>usermail@example.com</p>
                </div>

                <div className='profile-links'>

                    <div className='link-item'
                        onClick={() => setShowEditProfile(true)}
                    >
                        <img src={pencilIcon} alt="Item Icon"
                            loading="lazy" className="link-icon"
                        />
                        <p>Edit Profile</p>
                        <img src={openIcon} alt="Open icon"
                            loading="lazy" className="open-icon"
                        />
                    </div>

                    <div className='link-item'
                        onClick = {() => navigate('/dashboard')}
                    >
                        <img src={searchIcon} alt="Search Icon"
                            loading="lazy" className="link-icon"
                        />
                        <p>Search Flights</p>
                        <img src={openIcon} alt="Open icon"
                            loading="lazy" className="open-icon"
                        />
                    </div>

                    <div className='link-item'
                        onClick = {() => navigate('/bookings')}
                    >
                        <img src={bookingIcon} alt="Item Icon"
                            loading="lazy" className="link-icon"
                        />
                        <p>Bookings</p>
                        <img src={openIcon} alt="Open icon"
                            loading="lazy" className="open-icon"
                        />
                    </div>

                    <div className='link-item'
                        onClick = {() => navigate('/favorite')}
                    >
                        <img src={favoriteIcon} alt="Item Icon"
                            loading="lazy" className="link-icon"
                        />
                        <p>Favorites</p>
                        <img src={openIcon} alt="Item icon"
                            loading="lazy" className="open-icon"
                        />
                    </div>

                    <div className='link-item link-item-last'
                        onClick = {handleLogOut}
                    >
                        <img src={logoutIcon} alt="Item Icon"
                            loading="lazy" className="link-icon"
                        />
                        <p>Log Out</p>
                        <img src={openIcon} alt="Item icon"
                            loading="lazy" className="open-icon"
                        />
                    </div>

                </div>

                <nav>
                    <div className='nav-container'>
                        <img src={homeIcon} alt="House icon"
                            title="Go back home" className='nav-home'
                            onClick={() => navigate('/dashboard')}
                        />
                        <p>Home</p>
                    </div>

                    <div className='nav-container'
                        onClick={() => navigate('/bookings')}
                    >
                        <img src={bookingIcon2} alt="Search icon"
                            title="Book a Hotel/Cars/Destination"
                            className='nav-search'
                        />
                        <p>Bookings</p>
                    </div>

                    <div className='nav-container'
                        onClick={() => navigate('/favorite')}
                    >
                        <img src={favoriteIcon} alt="Favourite icon"
                            title="Favorite Flights" className='nav-favorite'
                        />
                        <p>Favorites</p>
                    </div>

                    <div className='nav-container'>
                        <img src={profileIcon} alt="Profile icon"
                            title="Edit Profile" className='nav-profile'
                            onClick={() => navigate('/profile')}
                        />
                        <p>Profile</p>
                    </div>
                </nav>
            </div>
        </div>

        {showEditProfile &&
            <EditProfile onClose={() => setShowEditProfile(false)} 
                pfp = {profileImg}
                name = {profileName}
                handleSave = {updateProfile}
            />
        }
    </>
}

export default UserProfile;