import { useEffect, useState } from "react";
import {
  Search,
  Phone,
  Eye,
  Calendar,
  Car,
  MapPin,
  Star,
  Zap,
  Shield,
  Award,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../../services/Api";
import "./Home.css";

const AUTO_SLIDE_INTERVAL = 3000;

const Home = () => {
  const [animateHero, setAnimateHero] = useState(false);
  const [animateCars, setAnimateCars] = useState(false);
  const [featuredCars, setFeaturedCars] = useState([]);
  const [carImages, setCarImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [slideIndexes, setSlideIndexes] = useState({});
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setTimeout(() => setAnimateHero(true), 100);
    setTimeout(() => setAnimateCars(true), 800);
  }, []);

  useEffect(() => {
    const fetchCarsAndImages = async () => {
      setLoading(true);
      setError(null);
      try {
        const [carsRes, imagesRes] = await Promise.all([
          api.get("/CarListing", { params: { page: 1, pageSize: 3 } }),
          api.get("/CarImage", { params: { page: 1, pageSize: 1000 } }),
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

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndexes((prev) => {
        const next = { ...prev };
        featuredCars.forEach((car) => {
          const images = carImages.filter(
            (img) => Number(img.carId) === Number(car.id)
          );
          if (images.length > 1) {
            next[car.id] =
              typeof next[car.id] === "number"
                ? (next[car.id] + 1) % images.length
                : 1;
          }
        });
        return next;
      });
    }, AUTO_SLIDE_INTERVAL);
    return () => clearInterval(interval);
  }, [featuredCars, carImages]);

  const getCarImages = (carId) =>
    carImages.filter((img) => Number(img.carId) === Number(carId));

  const getCurrentImage = (carId) => {
    const images = getCarImages(carId);
    if (!images.length)
      return "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=600&q=80";
    const idx = slideIndexes[carId] || 0;
    return images[idx % images.length].imageUrl;
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Add search functionality here
    console.log("Searching for:", searchQuery);
  };

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-overlay"></div>
          <div className="floating-elements">
            <div className="floating-circle circle-1"></div>
            <div className="floating-circle circle-2"></div>
            <div className="floating-circle circle-3"></div>
          </div>
        </div>

        <div className="hero-content">
          <div className={`hero-badge ${animateHero ? "animate-in" : ""}`}>
            <Star size={16} />
            <span>Premium Car Marketplace</span>
          </div>

          <h1
            className={`hero-title ${animateHero ? "animate-in delay-1" : ""}`}
          >
            Find Your Perfect
            <span className="title-gradient"> Dream Car</span>
          </h1>

          <p
            className={`hero-subtitle ${
              animateHero ? "animate-in delay-2" : ""
            }`}
          >
            Discover exceptional vehicles from trusted dealers and private
            sellers. Your next adventure starts here.
          </p>

          <form
            onSubmit={handleSearch}
            className={`search-container ${
              animateHero ? "animate-in delay-3" : ""
            }`}
          >
            <div className="search-input-wrapper">
              <Search size={20} className="search-icon" />
              <input
                type="text"
                placeholder="Search by brand, model, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
            <button type="submit" className="search-button">
              <span>Search</span>
              <Zap size={18} />
            </button>
          </form>

          <div
            className={`hero-stats ${animateHero ? "animate-in delay-4" : ""}`}
          >
            <div className="stat-item">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Premium Cars</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <div className="feature-card">
            <div className="feature-icon">
              <Shield size={32} />
            </div>
            <h3>Verified Dealers</h3>
            <p>
              All our dealers are thoroughly vetted and verified for your peace
              of mind
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <Award size={32} />
            </div>
            <h3>Quality Assured</h3>
            <p>
              Every vehicle undergoes comprehensive inspection before listing
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <Zap size={32} />
            </div>
            <h3>Instant Connect</h3>
            <p>
              Connect with sellers instantly through our advanced messaging
              system
            </p>
          </div>
        </div>
      </section>

      {/* Featured Cars Section */}
      <section className="featured-section">
        <div className="section-header">
          <h2 className={`section-title ${animateCars ? "animate-in" : ""}`}>
            Featured Vehicles
            <span className="title-underline"></span>
          </h2>
          <p
            className={`section-subtitle ${
              animateCars ? "animate-in delay-1" : ""
            }`}
          >
            Handpicked premium vehicles from our exclusive collection
          </p>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="loading-grid">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="car-skeleton">
                  <div className="skeleton-image"></div>
                  <div className="skeleton-content">
                    <div className="skeleton-title"></div>
                    <div className="skeleton-text"></div>
                    <div className="skeleton-text short"></div>
                    <div className="skeleton-buttons">
                      <div className="skeleton-button"></div>
                      <div className="skeleton-button"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : error ? (
          <div className="error-container">
            <div className="error-content">
              <h3>Unable to load featured cars</h3>
              <p>{error}</p>
            </div>
          </div>
        ) : (
          <div className="cars-grid">
            {featuredCars.length === 0 ? (
              <div className="empty-state">
                <Car size={48} />
                <h3>No featured cars available</h3>
                <p>Check back soon for new arrivals</p>
              </div>
            ) : (
              featuredCars.map((car, idx) => (
                <div
                  key={car.id}
                  className={`featured-car-card ${
                    animateCars ? "animate-in" : ""
                  }`}
                  style={{ animationDelay: `${0.2 + idx * 0.2}s` }}
                >
                  <div className="car-image-container">
                    <img
                      src={getCurrentImage(car.id) || "/placeholder.svg"}
                      alt={car.title}
                      className="car-image"
                    />

                    {/* Year Badge */}
                    <div className="year-badge">
                      <Calendar size={14} />
                      <span>{car.manufactureYear || "N/A"}</span>
                    </div>

                    {/* Price Badge */}
                    {car.price && (
                      <div className="price-badge">
                        {car.price} {car.currency || ""}
                      </div>
                    )}

                    {/* Carousel Indicators */}
                    {getCarImages(car.id).length > 1 && (
                      <div className="carousel-indicators">
                        {getCarImages(car.id).map((_, i) => (
                          <div
                            key={i}
                            className={`indicator ${
                              (slideIndexes[car.id] || 0) === i ? "active" : ""
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="car-content">
                    <h3 className="car-title">{car.title}</h3>

                    <div className="car-specs">
                      <div className="spec-item">
                        <Car size={16} />
                        <span>
                          {car.mileageKm
                            ? `${car.mileageKm} km`
                            : "Mileage N/A"}
                        </span>
                      </div>
                      <div className="spec-item">
                        <MapPin size={16} />
                        <span>Available Now</span>
                      </div>
                    </div>

                    <p className="car-description">
                      {car.description?.slice(0, 85)}
                      {car.description?.length > 85 ? "..." : ""}
                    </p>

                    <div className="car-actions">
                      <a
                        href=""
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-btn primary"
                      >
                        <Phone size={16} />
                        <span>Contact</span>
                      </a>
                      <Link
                        to={`/cars/${car.id}`}
                        className="action-btn secondary"
                      >
                        <Eye size={16} />
                        <span>View Details</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        <div
          className={`view-all-container ${
            animateCars ? "animate-in delay-4" : ""
          }`}
        >
          <Link to="/cars" className="view-all-btn">
            <span>View All Cars</span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
