import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <h1>Find Your Dream Car</h1>
        <p>Browse thousands of new and used cars from trusted dealers</p>
        <div className="search-bar">
          <input type="text" placeholder="Search cars, brands, or models..." />
          <button>Search</button>
        </div>
      </section>

      <section className="featured-cars">
        <h2>Featured Cars</h2>
        <div className="car-grid">
          <div className="car-card">
            <img src="https://via.placeholder.com/300x180" alt="Car 1" />
            <h3>2021 Toyota Camry</h3>
            <p>$22,500</p>
          </div>
          <div className="car-card">
            <img src="https://via.placeholder.com/300x180" alt="Car 2" />
            <h3>2020 Honda Civic</h3>
            <p>$19,900</p>
          </div>
          <div className="car-card">
            <img src="https://via.placeholder.com/300x180" alt="Car 3" />
            <h3>2019 BMW 3 Series</h3>
            <p>$27,800</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
