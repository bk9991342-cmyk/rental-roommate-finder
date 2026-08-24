import { useState } from "react";

import {
  Link,
  useParams,
} from "react-router-dom";

import {
  MapPin,
  Briefcase,
  IndianRupee,
  User,
  Heart,
  MessageCircle,
  CheckCircle,
  XCircle,
  PawPrint,
  Cigarette,
  Wine,
} from "lucide-react";

import { useApp } from "../context/AppContext";

import Modal from "../components/Modal";
import Toast from "../components/Toast";

function RoommateDetails() {
  const { id } = useParams();

  const { roommates } = useApp();

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [toast, setToast] = useState({
    message: "",
    type: "success",
  });

  const roommate = roommates.find(
    (item) => Number(item.id) === Number(id)
  );

  if (!roommate) {
    return (
      <main className="page">
        <div className="empty-state">
          <div className="empty-state-icon">
            👤
          </div>

          <h1>Roommate Not Found</h1>

          <p>
            The roommate profile you are looking
            for does not exist.
          </p>

          <Link
            to="/roommates"
            className="btn btn-primary"
          >
            Browse Roommates
          </Link>
        </div>
      </main>
    );
  }

  const compatibilityScore = 85;

  function handleContact() {
    setIsModalOpen(false);

    setToast({
      message:
        `Your interest has been sent to ${roommate.name}!`,
      type: "success",
    });
  }

  function getFirstName(name) {
    return name.split(" ")[0];
  }

  return (
    <>
      <main className="page">
        <div className="roommate-details-page">

          {/* LEFT PROFILE CARD */}
          <aside className="roommate-profile-card">

            <img
              src={roommate.image}
              alt={roommate.name}
              className="roommate-profile-image"
            />

            <div className="profile-name">
              <h1>{roommate.name}</h1>

              <p>
                {roommate.age} years old
              </p>
            </div>

            <div className="profile-location">
              <MapPin size={18} />

              <span>
                {roommate.location}
              </span>
            </div>

            {/* Compatibility */}
            <div className="compatibility-card">
              <span>
                Compatibility Score
              </span>

              <strong>
                {compatibilityScore}%
              </strong>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width:
                      `${compatibilityScore}%`,
                  }}
                />
              </div>
            </div>

            <button
              className="btn btn-primary btn-full"
              onClick={() =>
                setIsModalOpen(true)
              }
            >
              <MessageCircle size={18} />

              Contact {getFirstName(roommate.name)}
            </button>
          </aside>

          {/* RIGHT CONTENT */}
          <section className="roommate-profile-content">

            {/* About */}
            <div className="profile-section">
              <h2>
                <User size={22} />
                About
              </h2>

              <p>
                Hi! I am {roommate.name}. I am a{" "}
                {roommate.occupation} looking for
                a compatible roommate in{" "}
                {roommate.location}.
              </p>
            </div>

            {/* Basic Information */}
            <div className="profile-section">
              <h2>
                <Briefcase size={22} />
                Basic Information
              </h2>

              <div className="profile-info-grid">

                <div className="info-item">
                  <span>
                    Occupation
                  </span>

                  <strong>
                    {roommate.occupation}
                  </strong>
                </div>

                <div className="info-item">
                  <span>
                    Age
                  </span>

                  <strong>
                    {roommate.age} years
                  </strong>
                </div>

                <div className="info-item">
                  <span>
                    Gender
                  </span>

                  <strong>
                    {roommate.gender}
                  </strong>
                </div>

                <div className="info-item">
                  <span>
                    Preferred Location
                  </span>

                  <strong>
                    {roommate.location}
                  </strong>
                </div>

              </div>
            </div>

            {/* Budget */}
            <div className="profile-section">
              <h2>
                <IndianRupee size={22} />
                Budget
              </h2>

              <div className="budget-card">
                <strong>
                  ₹
                  {Number(
                    roommate.budget || 0
                  ).toLocaleString("en-IN")}
                </strong>

                <span>
                  Maximum monthly budget
                </span>
              </div>
            </div>

            {/* Interests */}
            <div className="profile-section">
              <h2>
                <Heart size={22} />
                Interests
              </h2>

              <div className="profile-interests">
                {roommate.interests?.map(
                  (interest) => (
                    <span key={interest}>
                      {interest}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Lifestyle */}
            <div className="profile-section">
              <h2>
                Lifestyle Preferences
              </h2>

              <div className="lifestyle-grid">

                <div className="lifestyle-item">
                  <span>
                    🏠 Lifestyle
                  </span>

                  <strong>
                    {roommate.lifestyle || "N/A"}
                  </strong>
                </div>

                <div className="lifestyle-item">
                  <span>
                    🧹 Cleanliness
                  </span>

                  <strong>
                    {roommate.cleanliness || "N/A"}
                  </strong>
                </div>

                <div className="lifestyle-item">
                  <span>
                    <Cigarette size={18} />
                    Smoking
                  </span>

                  {roommate.smoking ? (
                    <strong className="yes">
                      <CheckCircle size={16} />
                      Yes
                    </strong>
                  ) : (
                    <strong className="no">
                      <XCircle size={16} />
                      No
                    </strong>
                  )}
                </div>

                <div className="lifestyle-item">
                  <span>
                    <Wine size={18} />
                    Drinking
                  </span>

                  {roommate.drinking ? (
                    <strong className="yes">
                      <CheckCircle size={16} />
                      Yes
                    </strong>
                  ) : (
                    <strong className="no">
                      <XCircle size={16} />
                      No
                    </strong>
                  )}
                </div>

                <div className="lifestyle-item">
                  <span>
                    <PawPrint size={18} />
                    Pets
                  </span>

                  {roommate.pets ? (
                    <strong className="yes">
                      <CheckCircle size={16} />
                      Yes
                    </strong>
                  ) : (
                    <strong className="no">
                      <XCircle size={16} />
                      No
                    </strong>
                  )}
                </div>

              </div>
            </div>

            <Link
              to="/roommates"
              className="btn btn-secondary"
            >
              ← Back to Roommates
            </Link>

          </section>
        </div>
      </main>

      {/* CONTACT MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Contact ${roommate.name}`}
      >
        <div className="contact-modal">

          <p>
            Send your interest to{" "}
            <strong>
              {roommate.name}
            </strong>
            .
          </p>

          <textarea
            placeholder="Write your message..."
            defaultValue={`Hi ${getFirstName(roommate.name)}, I found your roommate profile on RentMate and I would like to connect with you.`}
            rows="5"
          />

          <div className="modal-actions">

            <button
              className="btn btn-secondary"
              onClick={() =>
                setIsModalOpen(false)
              }
            >
              Cancel
            </button>

            <button
              className="btn btn-primary"
              onClick={handleContact}
            >
              Send Interest
            </button>

          </div>
        </div>
      </Modal>

      {/* TOAST */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() =>
          setToast({
            message: "",
            type: "success",
          })
        }
      />
    </>
  );
}

export default RoommateDetails;