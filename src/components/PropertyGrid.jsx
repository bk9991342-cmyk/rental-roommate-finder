import PropertyCard from "./PropertyCard";
import EmptyState from "./EmptyState";

function PropertyGrid({
  properties = [],
  emptyTitle = "No Properties Found",
  emptyMessage = "Try changing your search or filters.",
  showEmptyButton = false,
}) {
  if (!properties || properties.length === 0) {
    return (
      <EmptyState
        icon="🏠"
        title={emptyTitle}
        message={emptyMessage}
        buttonText={
          showEmptyButton
            ? "Browse Properties"
            : undefined
        }
        buttonLink="/properties"
      />
    );
  }

  return (
    <div className="property-grid">
      {properties.map((property) => (
        <PropertyCard
          key={property.id}
          property={property}
        />
      ))}
    </div>
  );
}

export default PropertyGrid;