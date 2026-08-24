function FilterPanel({
  filters,
  setFilters
}) {

  function updateFilter(key, value) {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  }

  return (
    <aside className="filter-panel">

      <h3>Filters</h3>

      <label>
        Location
      </label>

      <select
        value={filters.location}
        onChange={e =>
          updateFilter(
            "location",
            e.target.value
          )
        }
      >
        <option value="">
          All Locations
        </option>

        <option>Lucknow</option>
        <option>Delhi</option>
        <option>Noida</option>
        <option>Varanasi</option>
        <option>Mumbai</option>
        <option>Kanpur</option>
      </select>

      <label>
        Maximum Budget
      </label>

      <input
        type="number"
        placeholder="₹ Maximum"
        value={filters.maxPrice}
        onChange={e =>
          updateFilter(
            "maxPrice",
            e.target.value
          )
        }
      />

      <label>
        Property Type
      </label>

      <select
        value={filters.type}
        onChange={e =>
          updateFilter(
            "type",
            e.target.value
          )
        }
      >
        <option value="">
          All Types
        </option>

        <option>Apartment</option>
        <option>House</option>
        <option>Villa</option>
        <option>Room</option>
        <option>Studio</option>
      </select>

      <label>
        Bedrooms
      </label>

      <select
        value={filters.bedrooms}
        onChange={e =>
          updateFilter(
            "bedrooms",
            e.target.value
          )
        }
      >
        <option value="">
          Any
        </option>

        <option value="1">
          1+
        </option>

        <option value="2">
          2+
        </option>

        <option value="3">
          3+
        </option>
      </select>

      <label>
        Furnished
      </label>

      <select
        value={filters.furnished}
        onChange={e =>
          updateFilter(
            "furnished",
            e.target.value
          )
        }
      >
        <option value="">
          Any
        </option>

        <option value="true">
          Furnished
        </option>

        <option value="false">
          Unfurnished
        </option>
      </select>

    </aside>
  );
}

export default FilterPanel;