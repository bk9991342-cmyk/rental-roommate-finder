import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useApp } from "../context/AppContext";

function AddProperty() {

  const { addProperty } = useApp();

  const navigate = useNavigate();

  const [form, setForm] = useState({

    title: "",
    location: "",
    area: "",
    price: "",
    type: "Apartment",
    bedrooms: 1,
    bathrooms: 1,
    furnished: true,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
    amenities: [],
    description: ""

  });

  function handleChange(e) {

    const {
      name,
      value,
      type,
      checked
    } = e.target;

    setForm(prev => ({
      ...prev,

      [name]:
        type === "checkbox"
          ? checked
          : value
    }));
  }

  function handleSubmit(e) {

    e.preventDefault();

    addProperty({
      ...form,
      price: Number(form.price),
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      amenities: [
        "WiFi",
        "Parking",
        "Security"
      ]
    });

    alert(
      "Property added successfully!"
    );

    navigate("/properties");
  }

  return (
    <main className="page">

      <div className="form-container">

        <h1>
          Add Property
        </h1>

        <form
          onSubmit={handleSubmit}
          className="property-form"
        >

          <input
            name="title"
            placeholder="Property title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <input
            name="location"
            placeholder="City"
            value={form.location}
            onChange={handleChange}
            required
          />

          <input
            name="area"
            placeholder="Area"
            value={form.area}
            onChange={handleChange}
            required
          />

          <input
            name="price"
            type="number"
            placeholder="Monthly rent"
            value={form.price}
            onChange={handleChange}
            required
          />

          <select
            name="type"
            value={form.type}
            onChange={handleChange}
          >
            <option>
              Apartment
            </option>

            <option>
              House
            </option>

            <option>
              Villa
            </option>

            <option>
              Room
            </option>

            <option>
              Studio
            </option>
          </select>

          <input
            name="bedrooms"
            type="number"
            min="1"
            value={form.bedrooms}
            onChange={handleChange}
          />

          <input
            name="bathrooms"
            type="number"
            min="1"
            value={form.bathrooms}
            onChange={handleChange}
          />

          <label className="checkbox">

            <input
              name="furnished"
              type="checkbox"
              checked={form.furnished}
              onChange={handleChange}
            />

            Furnished

          </label>

          <textarea
            name="description"
            placeholder="Property description"
            value={form.description}
            onChange={handleChange}
            rows="5"
          />

          <button
            className="btn primary"
            type="submit"
          >
            Add Property
          </button>

        </form>

      </div>

    </main>
  );
}

export default AddProperty;