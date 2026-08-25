# 🏠 RentMate – Rental & Roommate Finder

A modern and responsive **Rental Property & Roommate Finder** application built with React. RentMate helps users search for rental properties, filter listings by budget and location, save favorite properties, compare multiple properties, and find compatible roommates based on lifestyle preferences.

---

## 📸 Project Preview

![RentMate Preview](https://via.placeholder.com/1200x600?text=RentMate+Rental+%26+Roommate+Finder)

> Replace the image above with your own project screenshot later.

---

## 🚀 Features

### 🏠 Property Features

- Browse rental properties
- Search properties by name or location
- Filter properties by:
  - Location
  - Budget
  - Property type
  - Number of bedrooms
  - Furnished status
- View complete property details
- Add properties to favorites
- Remove properties from favorites
- Compare multiple properties
- Add new rental properties
- View property statistics

---

### ❤️ Favorites System

- Save favorite properties
- Remove properties from favorites
- Persistent favorites using LocalStorage
- View all saved properties in one place

---

### ⚖️ Property Comparison

- Compare multiple properties
- Compare rent prices
- Compare locations
- Compare bedrooms
- Compare property type
- Compare furnishing status
- Compare ratings and amenities

---

### 👥 Roommate Finder

- Browse roommate profiles
- Search compatible roommates
- Filter roommates
- View detailed roommate profiles
- View roommate interests
- View lifestyle preferences
- View budget preferences
- Compatibility score interface
- Contact roommate interface
- Lifestyle information including:
  - Smoking
  - Drinking
  - Pets
  - Cleanliness
  - Daily lifestyle

---

### 📊 Dashboard & Statistics

- Total property statistics
- Favorite property count
- Available roommate count
- Average rental price
- Property charts
- Interactive statistics using Chart.js

---

### 🎨 User Interface

- Fully responsive design
- Mobile-friendly layout
- Modern card-based interface
- Reusable React components
- Modal system
- Toast notifications
- Empty states
- Dark mode support
- Smooth animations
- Responsive navigation

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend library |
| JavaScript | Application logic |
| HTML | Page structure |
| CSS | Styling and responsive design |
| React Router DOM | Page navigation |
| Context API | Global state management |
| LocalStorage | Data persistence |
| Chart.js | Data visualization |
| Lucide React | Icons |
| Vite | Development environment |

---

## 📁 Project Structure

```text
rentmate-rental-roommate-finder/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── EmptyState.jsx
│   │   ├── FilterPanel.jsx
│   │   ├── Footer.jsx
│   │   ├── Modal.jsx
│   │   ├── Navbar.jsx
│   │   ├── PropertyCard.jsx
│   │   ├── PropertyGrid.jsx
│   │   ├── RoommateCard.jsx
│   │   ├── SearchBar.jsx
│   │   ├── StatCard.jsx
│   │   └── Toast.jsx
│   │
│   ├── context/
│   │   └── AppContext.jsx
│   │
│   ├── data/
│   │   ├── properties.js
│   │   └── roommates.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Properties.jsx
│   │   ├── PropertyDetails.jsx
│   │   ├── Favorites.jsx
│   │   ├── Compare.jsx
│   │   ├── Roommates.jsx
│   │   ├── RoommateDetails.jsx
│   │   ├── Dashboard.jsx
│   │   ├── AddProperty.jsx
│   │   └── NotFound.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
