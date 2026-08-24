import { Link } from "react-router-dom";
import {
  Search,
  Users,
  ShieldCheck,
  Home as HomeIcon
} from "lucide-react";

function Home() {

  return (
    <main>

      <section className="hero">

        <div className="hero-content">

          <span className="hero-label">
            🏠 Find your perfect place
          </span>

          <h1>
            Find a Home
            <br />
            You'll Love Living In
          </h1>

          <p>
            Discover apartments, houses and
            roommates that match your lifestyle
            and budget.
          </p>

          <div className="hero-actions">

            <Link
              to="/properties"
              className="btn primary large"
            >
              <Search size={20} />
              Find Properties
            </Link>

            <Link
              to="/roommates"
              className="btn secondary large"
            >
              <Users size={20} />
              Find Roommates
            </Link>

          </div>

        </div>

      </section>

      <section className="features">

        <div className="feature">

          <HomeIcon />

          <h3>
            Thousands of Properties
          </h3>

          <p>
            Search homes according to your
            budget and location.
          </p>

        </div>

        <div className="feature">

          <Users />

          <h3>
            Find Compatible Roommates
          </h3>

          <p>
            Match with people who share
            your lifestyle.
          </p>

        </div>

        <div className="feature">

          <ShieldCheck />

          <h3>
            Compare & Save
          </h3>

          <p>
            Compare properties and save
            your favorite options.
          </p>

        </div>

      </section>

    </main>
  );
}

export default Home;