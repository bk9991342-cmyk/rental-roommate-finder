import PropertyCard from "../components/PropertyCard";
import { useApp } from "../context/AppContext";

function Favorites() {

  const {
    properties,
    favorites
  } = useApp();

  const favoriteProperties =
    properties.filter(property =>
      favorites.includes(property.id)
    );

  return (
    <main className="page">

      <div className="page-header">

        <h1>
          ❤️ Favorite Properties
        </h1>

        <p>
          Properties you saved for later.
        </p>

      </div>

      {favoriteProperties.length === 0 ? (

        <div className="empty">

          <h2>
            No favorites yet
          </h2>

          <p>
            Click the ❤️ button on a property
            to save it.
          </p>

        </div>

      ) : (

        <div className="property-grid">

          {favoriteProperties.map(property => (

            <PropertyCard
              key={property.id}
              property={property}
            />

          ))}

        </div>

      )}

    </main>
  );
}

export default Favorites;