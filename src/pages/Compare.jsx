import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

function Compare() {

  const {
    compareList,
    removeFromCompare
  } = useApp();

  if (compareList.length === 0) {

    return (
      <main className="page">

        <div className="empty">

          <h1>
            No Properties to Compare
          </h1>

          <p>
            Add properties to compare their
            prices, rooms and amenities.
          </p>

          <Link
            to="/properties"
            className="btn primary"
          >
            Browse Properties
          </Link>

        </div>

      </main>
    );
  }

  return (
    <main className="page">

      <div className="page-header">

        <h1>
          Compare Properties
        </h1>

        <p>
          Compare up to 3 properties.
        </p>

      </div>

      <div className="compare-table">

        <table>

          <thead>

            <tr>
              <th>Feature</th>

              {compareList.map(property => (

                <th key={property.id}>

                  <img
                    src={property.image}
                    alt={property.title}
                  />

                  <h3>
                    {property.title}
                  </h3>

                  <button
                    onClick={() =>
                      removeFromCompare(
                        property.id
                      )
                    }
                    className="remove-btn"
                  >
                    Remove
                  </button>

                </th>

              ))}

            </tr>

          </thead>

          <tbody>

            <tr>
              <td>Location</td>

              {compareList.map(property =>
                <td key={property.id}>
                  {property.location}
                </td>
              )}

            </tr>

            <tr>
              <td>Monthly Rent</td>

              {compareList.map(property =>
                <td key={property.id}>
                  ₹{property.price.toLocaleString()}
                </td>
              )}

            </tr>

            <tr>
              <td>Bedrooms</td>

              {compareList.map(property =>
                <td key={property.id}>
                  {property.bedrooms}
                </td>
              )}

            </tr>

            <tr>
              <td>Bathrooms</td>

              {compareList.map(property =>
                <td key={property.id}>
                  {property.bathrooms}
                </td>
              )}

            </tr>

            <tr>
              <td>Property Type</td>

              {compareList.map(property =>
                <td key={property.id}>
                  {property.type}
                </td>
              )}

            </tr>

            <tr>
              <td>Rating</td>

              {compareList.map(property =>
                <td key={property.id}>
                  ⭐ {property.rating}
                </td>
              )}

            </tr>

            <tr>
              <td>Furnished</td>

              {compareList.map(property =>
                <td key={property.id}>
                  {property.furnished
                    ? "Yes"
                    : "No"}
                </td>
              )}

            </tr>

          </tbody>

        </table>

      </div>

    </main>
  );
}

export default Compare;