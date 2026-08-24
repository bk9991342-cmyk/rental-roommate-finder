import { Link } from "react-router-dom";
import {
  Home,
  Heart,
  Users,
  BarChart3,
  GitCompare,
  Moon,
  Sun
} from "lucide-react";

import { useApp } from "../context/AppContext";

function Navbar() {

  const {
    favorites,
    compareList,
    darkMode,
    setDarkMode
  } = useApp();

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        🏠 RentMate
      </Link>

      <div className="nav-links">

        <Link to="/">
          <Home size={18} />
          Home
        </Link>

        <Link to="/properties">
          Properties
        </Link>

        <Link to="/roommates">
          <Users size={18} />
          Roommates
        </Link>

        <Link to="/favorites">
          <Heart size={18} />
          Favorites
          {favorites.length > 0 && (
            <span className="badge">
              {favorites.length}
            </span>
          )}
        </Link>

        <Link to="/compare">
          <GitCompare size={18} />
          Compare
          {compareList.length > 0 && (
            <span className="badge">
              {compareList.length}
            </span>
          )}
        </Link>

        <Link to="/dashboard">
          <BarChart3 size={18} />
          Dashboard
        </Link>

        <button
          className="theme-btn"
          onClick={() =>
            setDarkMode(!darkMode)
          }
        >
          {darkMode
            ? <Sun size={19} />
            : <Moon size={19} />
          }
        </button>

      </div>

    </nav>
  );
}

export default Navbar;