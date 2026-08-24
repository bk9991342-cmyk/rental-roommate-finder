import { useParams, Link } from "react-router-dom";

import {
  MapPin,
  BedDouble,
  Bath,
  Heart,
  Check
} from "lucide-react";

import { useApp } from "../context/AppContext";

function PropertyDetails() {

  const { id } = useParams();

  const {
    properties,
    toggleFavorite,
    isFavorite,
    addToCompare
  } = useApp();

  const property =
    properties.find(
      item => item.id === Number(id)
    );

  if (!property) {

    return (
      <main className="page">

        <div className="empty">

          <h1>
            Property Not Found
          </h1>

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

      <div className="details">

        <img
          className="details-image"
          src={property.image}
          alt={property.title}
        />

        <div className="details-content">

          <div className="details-title">

            <div>

              <span className="property-type">
                {property.type}
              </span>

              <h1>
                {property.title}
              </h1>

              <p className="location">
                <MapPin size={18} />
                {property.location},
                {" "}
                {property.area}
              </p>

            </div>

            <button
              className={`favorite-btn ${
                isFavorite(property.id)
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                toggleFavorite(property.id)
              }
            >
              <Heart
                fill={
                  isFavorite(property.id)
                    ? "currentColor"
                    : "none"
                }
              />
            </button>

          </div>

          <div className="price-large">

            ₹{property.price.toLocaleString()}

            <small>
              /month
            </small>

          </div>

          <div className="details-stats">

            <span>
              <BedDouble />
              {property.bedrooms}
              {" "}Bedrooms
            </span>

            <span>
              <Bath />
              {property.bathrooms}
              {" "}Bathrooms
            </span>

            <span>
              ⭐ {property.rating}
            </span>

          </div>

          <p className="description">
            {property.description}
          </p>

          <h3>
            Amenities
          </h3>

          <div className="amenities">

            {property.amenities.map(
              amenity => (

                <span key={amenity}>
                  <Check size={16} />
                  {amenity}
                </span>

              )
            )}

          </div>

          <div className="details-actions">

            <button
              className="btn primary"
              onClick={() =>
                alert(
                  "Contact feature is frontend-only."
                )
              }
            >
              Contact Owner
            </button>

            <button
              className="btn secondary"
              onClick={() =>
                addToCompare(property)
              }
            >
              Add to Compare
            </button>

          </div>

        </div>

      </div>

    </main>
  );
}

export default PropertyDetails;