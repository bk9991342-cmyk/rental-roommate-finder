import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import initialProperties from "../data/properties";
import initialRoommates from "../data/roommates";

const AppContext = createContext();

export function AppProvider({ children }) {

  const [properties, setProperties] = useState(() => {
    const saved = localStorage.getItem("rental-properties");

    return saved
      ? JSON.parse(saved)
      : initialProperties;
  });

  const [roommates] = useState(initialRoommates);

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("rental-favorites");

    return saved
      ? JSON.parse(saved)
      : [];
  });

  const [compareList, setCompareList] = useState(() => {
    const saved = localStorage.getItem("rental-compare");

    return saved
      ? JSON.parse(saved)
      : [];
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("rental-dark-mode") === "true";
  });

  useEffect(() => {
    localStorage.setItem(
      "rental-properties",
      JSON.stringify(properties)
    );
  }, [properties]);

  useEffect(() => {
    localStorage.setItem(
      "rental-favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(
      "rental-compare",
      JSON.stringify(compareList)
    );
  }, [compareList]);

  useEffect(() => {
    localStorage.setItem(
      "rental-dark-mode",
      darkMode
    );

    document.body.className =
      darkMode ? "dark" : "";
  }, [darkMode]);

  function toggleFavorite(id) {
    setFavorites(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      }

      return [...prev, id];
    });
  }

  function isFavorite(id) {
    return favorites.includes(id);
  }

  function addToCompare(property) {

    setCompareList(prev => {

      const exists = prev.some(
        item => item.id === property.id
      );

      if (exists) {
        return prev.filter(
          item => item.id !== property.id
        );
      }

      if (prev.length >= 3) {
        alert("You can compare maximum 3 properties.");
        return prev;
      }

      return [...prev, property];
    });
  }

  function removeFromCompare(id) {
    setCompareList(prev =>
      prev.filter(item => item.id !== id)
    );
  }

  function addProperty(property) {
    setProperties(prev => [
      ...prev,
      {
        ...property,
        id: Date.now(),
        rating: 0,
        reviews: 0
      }
    ]);
  }

  function updateProperty(updatedProperty) {
    setProperties(prev =>
      prev.map(property =>
        property.id === updatedProperty.id
          ? updatedProperty
          : property
      )
    );
  }

  function deleteProperty(id) {
    setProperties(prev =>
      prev.filter(property =>
        property.id !== id
      )
    );

    setFavorites(prev =>
      prev.filter(item => item !== id)
    );

    setCompareList(prev =>
      prev.filter(item => item.id !== id)
    );
  }

  return (
    <AppContext.Provider
      value={{
        properties,
        roommates,
        favorites,
        compareList,
        darkMode,
        setDarkMode,

        toggleFavorite,
        isFavorite,

        addToCompare,
        removeFromCompare,

        addProperty,
        updateProperty,
        deleteProperty
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}