// Simple reactive store for global demo state (favorites, cart, filters)
const listeners = new Set();

let state = {
  favorites: JSON.parse(localStorage.getItem("drugai_favorites") || "[]"),
  recentSearches: JSON.parse(localStorage.getItem("drugai_recent") || '["CDK2 inhibitor", "BRCA1 target", "COVID-19 Mpro"]'),
  selectedDisease: "Alzheimer's Disease",
  selectedDrug: null
};

export const store = {
  getState: () => state,
  setState: (fn) => {
    state = fn(state);
    localStorage.setItem("drugai_favorites", JSON.stringify(state.favorites));
    localStorage.setItem("drugai_recent", JSON.stringify(state.recentSearches));
    listeners.forEach((l) => l(state));
  },
  subscribe: (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }
};
