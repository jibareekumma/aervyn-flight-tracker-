import { createContext, useContext, useState } from "react";
import pfp from "/photos/pfp 1.jpg";

const ProfileContext = createContext(null);
const PROFILE_KEY = "aervyn_profile";
const LEGACY_PROFILE_KEY = "jetpulse_profile";

function getStoredProfile() {
  try {
    const stored = localStorage.getItem(PROFILE_KEY) ?? localStorage.getItem(LEGACY_PROFILE_KEY);
    if (!stored) return null;
    const parsed = JSON.parse(stored);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

export function ProfileProvider({ children }) {
  const [storedProfile] = useState(getStoredProfile);
  const [profileImg, setProfileImg] = useState(storedProfile?.image || pfp);
  const [profileName, setProfileName] = useState(storedProfile?.name || "User Name");

  function updateProfile(name, image) {
    const nextProfile = {
      name: name?.trim() || profileName,
      image: image || profileImg,
    };

    setProfileName(nextProfile.name);
    setProfileImg(nextProfile.image);

    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(nextProfile));
    } catch {
      // Keep the in-memory profile usable when browser storage is unavailable.
    }
  }

  return (
    <ProfileContext.Provider value={{ profileImg, profileName, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProfile() {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error("useProfile must be used within a ProfileProvider.");
  }
  return context;
}
