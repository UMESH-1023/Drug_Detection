import { useState, useEffect } from "react";
import { store } from "../utils/stateStore";

export const useGlobalState = () => {
  const [state, setState] = useState(store.getState());

  useEffect(() => {
    return store.subscribe((newState) => setState(newState));
  }, []);

  const toggleFavorite = (drugId) => {
    store.setState((prev) => {
      const isFav = prev.favorites.includes(drugId);
      const newFavs = isFav
        ? prev.favorites.filter((id) => id !== drugId)
        : [...prev.favorites, drugId];
      return { ...prev, favorites: newFavs };
    });
  };

  const addRecentSearch = (query) => {
    if (!query) return;
    store.setState((prev) => {
      const filtered = prev.recentSearches.filter((q) => q !== query);
      return { ...prev, recentSearches: [query, ...filtered].slice(0, 5) };
    });
  };

  const setDisease = (disease) => {
    store.setState((prev) => ({ ...prev, selectedDisease: disease }));
  };

  const setSelectedDrug = (drug) => {
    store.setState((prev) => ({ ...prev, selectedDrug: drug }));
  };

  return {
    state,
    toggleFavorite,
    addRecentSearch,
    setDisease,
    setSelectedDrug
  };
};
