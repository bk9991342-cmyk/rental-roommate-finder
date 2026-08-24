import { Search } from "lucide-react";

function SearchBar({
  search,
  setSearch
}) {

  return (
    <div className="search-bar">

      <Search size={22} />

      <input
        type="text"
        placeholder="Search city, area or property..."
        value={search}
        onChange={e =>
          setSearch(e.target.value)
        }
      />

    </div>
  );
}

export default SearchBar;