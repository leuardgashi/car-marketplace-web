import React, { useEffect, useState } from "react";
import "./Home.css";
import Logo from "../../assets/images/carLogo.png";
import api from "../../services/Api";

const Home = () => {
  const [animateHero, setAnimateHero] = useState(false);
  const [animateCars, setAnimateCars] = useState(false);
  const [featuredCars, setFeaturedCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setTimeout(() => setAnimateHero(true), 100);
    setTimeout(() => setAnimateCars(true), 600);
  }, []);

  useEffect(() => {
    const fetchCars = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get("/CarListing", {
          params: { page: 1, pageSize: 3 },
        });
        setFeaturedCars(res.data);
      } catch (err) {
        setError("Failed to load featured cars.");
      } finally {
        setLoading(false);
      }
    };
    fetchCars();
  }, []);

  return (
    <div className="home">
      <section className="hero modern-hero">
        <div className="hero-bg-overlay" />
        <div className="hero-content">
          <img
            src={Logo}
            alt="Car Marketplace Logo"
            className="hero-logo-glass"
          />
          <h1 className={animateHero ? "fade-in-modern" : ""}>
            Discover, Compare, <span className="highlight">Drive</span>
          </h1>
          <p className={animateHero ? "fade-in-modern delay-1" : ""}>
            The most dynamic car marketplace. Find your next ride from top
            dealers and private sellers.
          </p>
          <div
            className={`search-bar-glass ${
              animateHero ? "fade-in-modern delay-2" : ""
            }`}
          >
            <input
              type="text"
              placeholder="Search cars, brands, or models..."
            />
            <button>Search</button>
          </div>
        </div>
        <div className="scroll-indicator-modern">
          <span className="arrow-down-modern" />
        </div>
      </section>

      <section className="featured-cars modern-featured">
        <h2 className={animateCars ? "fade-in-up-modern" : ""}>
          Featured Cars
        </h2>
        {loading ? (
          <div className="car-grid-modern">Loading...</div>
        ) : error ? (
          <div className="car-grid-modern error">{error}</div>
        ) : (
          <div className="car-grid-modern">
            {featuredCars.length === 0 ? (
              <div>No cars found.</div>
            ) : (
              featuredCars.map((car, idx) => (
                <div
                  className={`car-card-modern animated-card-modern ${
                    animateCars ? "fade-in-up-modern delay-" + (idx + 1) : ""
                  }`}
                  key={car.id}
                >
                  <div className="car-img-wrap">
                    {/* Placeholder image if none provided */}
                    <img
                      src={
                        car.img ||
                        "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=600&q=80"
                      }
                      alt={car.title}
                    />
                  </div>
                  <div className="car-info">
                    <h3>{car.title}</h3>
                    <p>
                      {car.price ? `${car.price} ${car.currency || ""}` : "Price on request"}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
