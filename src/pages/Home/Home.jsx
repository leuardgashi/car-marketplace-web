import React, { useEffect, useState } from "react";
import "./Home.css";
import Logo from "../../assets/images/carLogo.png";
import api from "../../services/Api";
import { Link } from "react-router-dom";

const AUTO_SLIDE_INTERVAL = 2500;

const Home = () => {
  const [animateHero, setAnimateHero] = useState(false);
  const [animateCars, setAnimateCars] = useState(false);
  const [featuredCars, setFeaturedCars] = useState([]);
  const [carImages, setCarImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [slideIndexes, setSlideIndexes] = useState({}); // {carId: index}

  useEffect(() => {
    setTimeout(() => setAnimateHero(true), 100);
    setTimeout(() => setAnimateCars(true), 600);
  }, []);

  useEffect(() => {
    const fetchCarsAndImages = async () => {
      setLoading(true);
      setError(null);
      try {
        const [carsRes, imagesRes] = await Promise.all([
          api.get("/CarListing", { params: { page: 1, pageSize: 3 } }),
          api.get("/CarImage", { params: { page: 1, pageSize: 1000 } })
        ]);
        setFeaturedCars(carsRes.data);
        setCarImages(imagesRes.data);
      } catch (err) {
        setError("Failed to load featured cars.");
      } finally {
        setLoading(false);
      }
    };
    fetchCarsAndImages();
  }, []);

  // Carousel auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndexes((prev) => {
        const next = { ...prev };
        featuredCars.forEach(car => {
          const images = carImages.filter(img => Number(img.carId) === Number(car.id));
          if (images.length > 1) {
            next[car.id] = typeof next[car.id] === "number" ? (next[car.id] + 1) % images.length : 1;
          }
        });
        return next;
      });
    }, AUTO_SLIDE_INTERVAL);
    return () => clearInterval(interval);
  }, [featuredCars, carImages]);

  const getCarImages = (carId) => carImages.filter(img => Number(img.carId) === Number(carId));
  const getCurrentImage = (carId) => {
    const images = getCarImages(carId);
    if (!images.length) return "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=600&q=80";
    const idx = slideIndexes[carId] || 0;
    return images[idx % images.length].imageUrl;
  };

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
                  className={`car-card-modern animated-card-modern delay-${idx + 1}`}
                  key={car.id}
                >
                  <div className="car-img-wrap" style={{ position: "relative" }}>
                    <img
                      src={getCurrentImage(car.id)}
                      alt={car.title}
                    />
                    {/* Carousel dots */}
                    <div style={{
                      position: "absolute", bottom: 10, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 6
                    }}>
                      {getCarImages(car.id).map((img, i) => (
                        <span
                          key={img.id}
                          style={{
                            width: 10, height: 10, borderRadius: "50%",
                            background: (slideIndexes[car.id] || 0) === i ? "#da1010" : "#fff",
                            border: "1.5px solid #da1010", display: "inline-block"
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="car-info">
                    <h3>{car.title}</h3>
                    <p>{car.manufactureYear} &bull; {car.mileageKm ? `${car.mileageKm} km` : "Mileage N/A"}</p>
                    <p style={{ color: "#da1010", fontWeight: 700 }}>
                      {car.price ? `${car.price} ${car.currency || ""}` : "Price on request"}
                    </p>
                    <p style={{ fontSize: "0.98rem", color: "#444", margin: "0.5rem 0 1rem 0" }}>
                      {car.description?.slice(0, 60)}{car.description?.length > 60 ? "..." : ""}
                    </p>
                    <div style={{ display: "flex", gap: 10 }}>
                      <a
                        href=""
                        target="_blank"
                        rel="noopener noreferrer"
                        className="car-card-details-btn"
                        style={{ background: "#da1010", color: "#fff" }}
                      >
                        Contact
                      </a>
                      <Link to={`/cars/${car.id}`} className="car-card-details-btn" style={{ background: "#fff", color: "#da1010", border: "1.5px solid #da1010" }}>
                        View Details
                      </Link>
                    </div>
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
