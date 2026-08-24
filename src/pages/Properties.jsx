import { useMemo, useState } from "react";

import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";
import PropertyGrid from "../components/PropertyGrid";

import { useApp } from "../context/AppContext";

function Properties() {
  const { properties } = useApp();

  const [search, setSearch] = useState("");

  const [filters, setFilters] = useState({
    location: "",
    maxPrice: "",
    type: "",
    bedrooms: "",
    furnished: "",
  });

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        property.title
          .toLowerCase()
          .includes(searchText) ||
        property.location
          .toLowerCase()
          .includes(searchText) ||
        property.area
          .toLowerCase()
          .includes(searchText);

      const matchesLocation =
        !filters.location ||
        property.location === filters.location;

      const matchesPrice =
        !filters.maxPrice ||
        property.price <= Number(filters.maxPrice);

      const matchesType =
        !filters.type ||
        property.type === filters.type;

      const matchesBedrooms =
        !filters.bedrooms ||
        property.bedrooms >= Number(filters.bedrooms);

      const matchesFurnished =
        filters.furnished === "" ||
        String(property.furnished) ===
          filters.furnished;

      return (
        matchesSearch &&
        matchesLocation &&
        matchesPrice &&
        matchesType &&
        matchesBedrooms &&
        matchesFurnished
      );
    });
  }, [properties, search, filters]);

  return (
    <main className="page">
      <div className="page-header">
        <h1>Find Your Perfect Home</h1>

        <p>
          Search thousands of rental properties.
        </p>
      </div>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div className="property-layout">
        <FilterPanel
          filters={filters}
          setFilters={setFilters}
        />

        <section className="property-results">
          <div className="results-header">
            <h2>
              {filteredProperties.length} Properties Found
            </h2>
          </div>

          <PropertyGrid
            properties={filteredProperties}
          />
        </section>
      </div>
    </main>
  );
}

export default Properties;