import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext(null);
const FAVORITES_KEY = "aervyn_favorites";
const LEGACY_FAVORITES_KEY = "jetpulse_favorites";

function readFavorites() {
  try {
    const stored = localStorage.getItem(FAVORITES_KEY) ?? localStorage.getItem(LEGACY_FAVORITES_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(readFavorites);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // Storage may be unavailable in private browsing or restricted contexts.
    }
  }, [favorites]);

  function getFavoriteId(item, type) {
    if (type === "flight") return `flight-${item.flightNumber}-${item.departureDate}`;
    if (type === "hotel") return `hotel-${item.id || item.name}`;
    if (type === "car") return `car-${item.id || item.name}`;
    return null;
  }

  function isFavorite(item, type) {
    const favId = getFavoriteId(item, type);
    return Boolean(favId) && favorites.some((favorite) => favorite.favId === favId);
  }

  function toggleFavorite(item, type) {
    const favId = getFavoriteId(item, type);
    if (!favId) return;

    setFavorites((previous) => {
      const exists = previous.some((favorite) => favorite.favId === favId);
      return exists
        ? previous.filter((favorite) => favorite.favId !== favId)
        : [...previous, { favId, type, data: item }];
    });
  }

  function removeFavorite(favId) {
    setFavorites((previous) => previous.filter((favorite) => favorite.favId !== favId));
  }

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite, removeFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider.");
  }
  return context;
}
