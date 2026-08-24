import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import {
  Bar,
  Pie
} from "react-chartjs-2";

import { useApp } from "../context/AppContext";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);


function Dashboard() {

  const {
    properties,
    favorites,
    roommates
  } = useApp();

  const averageRent =
    properties.length
      ? Math.round(
          properties.reduce(
            (sum, property) =>
              sum + property.price,
            0
          ) / properties.length
        )
      : 0;

  const locationCounts =
    properties.reduce(
      (acc, property) => {

        acc[property.location] =
          (acc[property.location] || 0) + 1;

        return acc;

      },
      {}
    );

  const barData = {

    labels:
      Object.keys(locationCounts),

    datasets: [
      {
        label: "Properties",
        data:
          Object.values(locationCounts)
      }
    ]

  };

  const typeCounts =
    properties.reduce(
      (acc, property) => {

        acc[property.type] =
          (acc[property.type] || 0) + 1;

        return acc;

      },
      {}
    );

  const pieData = {

    labels:
      Object.keys(typeCounts),

    datasets: [
      {
        label: "Property Types",
        data:
          Object.values(typeCounts)
      }
    ]

  };

  return (
    <main className="page">

      <div className="page-header">

        <h1>
          Rental Dashboard
        </h1>

        <p>
          Overview of your rental search.
        </p>

      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <span>🏠</span>

          <h3>
            Total Properties
          </h3>

          <strong>
            {properties.length}
          </strong>
        </div>

        <div className="stat-card">
          <span>❤️</span>

          <h3>
            Favorites
          </h3>

          <strong>
            {favorites.length}
          </strong>
        </div>

        <div className="stat-card">
          <span>👥</span>

          <h3>
            Roommates
          </h3>

          <strong>
            {roommates.length}
          </strong>
        </div>

        <div className="stat-card">
          <span>💰</span>

          <h3>
            Average Rent
          </h3>

          <strong>
            ₹{averageRent.toLocaleString()}
          </strong>
        </div>

      </div>

      <div className="charts-grid">

        <div className="chart-card">

          <h2>
            Properties by Location
          </h2>

          <Bar data={barData} />

        </div>

        <div className="chart-card">

          <h2>
            Property Types
          </h2>

          <Pie data={pieData} />

        </div>

      </div>

    </main>
  );
}

export default Dashboard;