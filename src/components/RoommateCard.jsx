import {
  MapPin,
  Briefcase,
  Heart
} from "lucide-react";

import { Link } from "react-router-dom";

function RoommateCard({
  roommate,
  score
}) {

  return (
    <div className="roommate-card">

      <div className="roommate-header">

        <img
          src={roommate.image}
          alt={roommate.name}
        />

        <div>

          <h3>
            {roommate.name}
          </h3>

          <p>
            {roommate.age} years old
          </p>

        </div>

      </div>

      <div className="roommate-details">

        <p>
          <Briefcase size={16} />
          {roommate.occupation}
        </p>

        <p>
          <MapPin size={16} />
          {roommate.location}
        </p>

        <p>
          💰 ₹{roommate.budget.toLocaleString()}
          /month
        </p>

        <p>
          🧹 Cleanliness:
          {" "}
          {roommate.cleanliness}
        </p>

        <p>
          🏠 Lifestyle:
          {" "}
          {roommate.lifestyle}
        </p>

      </div>

      <div className="match-score">

        <span>
          Compatibility
        </span>

        <strong>
          {score}%
        </strong>

      </div>

      <div className="interests">

        {roommate.interests.map(
          interest => (
            <span key={interest}>
              {interest}
            </span>
          )
        )}

      </div>

      <Link
        to={`/roommate/${roommate.id}`}
        className="btn primary full"
      >
        View Profile
      </Link>

    </div>
  );
}

export default RoommateCard;