import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Properties from "./pages/Properties";
import PropertyDetails from "./pages/PropertyDetails";
import Favorites from "./pages/Favorites";
import Compare from "./pages/Compare";
import Roommates from "./pages/Roommates";
import RoommateDetails from "./pages/RoommateDetails";
import Dashboard from "./pages/Dashboard";
import AddProperty from "./pages/AddProperty";
import NotFound from "./pages/NotFound";

function App() {

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/properties"
          element={<Properties />}
        />

        <Route
          path="/property/:id"
          element={<PropertyDetails />}
        />

        <Route
          path="/favorites"
          element={<Favorites />}
        />

        <Route
          path="/compare"
          element={<Compare />}
        />

        <Route
          path="/roommates"
          element={<Roommates />}
        />

        <Route
          path="/roommate/:id"
          element={<RoommateDetails />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/add-property"
          element={<AddProperty />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;