import {
  Heart,
  GitCompare,
  MapPin,
  BedDouble,
  Bath
} from "lucide-react";

import { Link } from "react-router-dom";

import { useApp } from "../context/AppContext";

function PropertyCard({ property }) {

  const {
    toggleFavorite,
    isFavorite,
    addToCompare,
    compareList
  } = useApp();

  const compared = compareList.some(
    item => item.id === property.id
  );

  return (
    <div className="property-card">

      <div className="property-image">

        <img
          src={property.image}
          alt={property.title}
        />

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

      <div className="property-content">

        <div className="property-type">
          {property.type}
        </div>

        <h3>
          {property.title}
        </h3>

        <p className="location">
          <MapPin size={16} />
          {property.location}, {property.area}
        </p>

        <div className="property-info">

          <span>
            <BedDouble size={16} />
            {property.bedrooms} Beds
          </span>

          <span>
            <Bath size={16} />
            {property.bathrooms} Baths
          </span>

        </div>

        <div className="property-bottom">

          <strong>
            ₹{property.price.toLocaleString()}
            <small>/month</small>
          </strong>

          <span className="rating">
            ⭐ {property.rating}
          </span>

        </div>

        <div className="card-actions">

          <Link
            to={`/property/${property.id}`}
            className="btn primary"
          >
            View Details
          </Link>

          <button
            className={`btn compare ${
              compared ? "selected" : ""
            }`}
            onClick={() =>
              addToCompare(property)
            }
          >
            <GitCompare size={16} />

            {compared
              ? "Compared"
              : "Compare"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default PropertyCard;