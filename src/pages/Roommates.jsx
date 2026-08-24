import { useMemo, useState } from "react";

import RoommateCard
  from "../components/RoommateCard";

import { useApp } from "../context/AppContext";

function Roommates() {

  const { roommates } = useApp();

  const [location, setLocation] =
    useState("");

  const [budget, setBudget] =
    useState("");

  const [lifestyle, setLifestyle] =
    useState("");

  const calculateScore = roommate => {

    let score = 60;

    if (
      location &&
      roommate.location === location
    ) {
      score += 15;
    }

    if (
      budget &&
      roommate.budget <= Number(budget)
    ) {
      score += 10;
    }

    if (
      lifestyle &&
      roommate.lifestyle === lifestyle
    ) {
      score += 15;
    }

    return Math.min(score, 100);
  };

  const filteredRoommates = useMemo(() => {

    return roommates.filter(roommate => {

      const locationMatch =
        !location ||
        roommate.location === location;

      const budgetMatch =
        !budget ||
        roommate.budget <=
          Number(budget);

      const lifestyleMatch =
        !lifestyle ||
        roommate.lifestyle === lifestyle;

      return (
        locationMatch &&
        budgetMatch &&
        lifestyleMatch
      );

    });

  }, [
    roommates,
    location,
    budget,
    lifestyle
  ]);

  return (
    <main className="page">

      <div className="page-header">

        <h1>
          Find Your Perfect Roommate
        </h1>

        <p>
          Match with people who fit your
          lifestyle and budget.
        </p>

      </div>

      <div className="roommate-filters">

        <select
          value={location}
          onChange={e =>
            setLocation(e.target.value)
          }
        >
          <option value="">
            Any Location
          </option>

          <option>Lucknow</option>
          <option>Delhi</option>
          <option>Noida</option>
          <option>Varanasi</option>
        </select>

        <input
          type="number"
          placeholder="Maximum Budget"
          value={budget}
          onChange={e =>
            setBudget(e.target.value)
          }
        />

        <select
          value={lifestyle}
          onChange={e =>
            setLifestyle(e.target.value)
          }
        >
          <option value="">
            Any Lifestyle
          </option>

          <option>Quiet</option>
          <option>Social</option>
          <option>Moderate</option>
        </select>

      </div>

      <div className="roommate-grid">

        {filteredRoommates.map(
          roommate => (

            <RoommateCard
              key={roommate.id}
              roommate={roommate}
              score={calculateScore(roommate)}
            />

          )
        )}

      </div>

    </main>
  );
}

export default Roommates;