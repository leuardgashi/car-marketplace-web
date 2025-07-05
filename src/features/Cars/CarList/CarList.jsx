import { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Phone,
  Calendar,
  Car,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../../../services/Api";
import "./CarList.css";

const PAGE_SIZE = 10;
const AUTO_SLIDE_INTERVAL = 3000;

const LoadingSkeleton = () => (
  <div className="car-grid">
    {[...Array(6)].map((_, i) => (
      <div key={i} className="car-card-skeleton">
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
);

const CarList = () => {
  const [cars, setCars] = useState([]);
  const [carImages, setCarImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [slideIndexes, setSlideIndexes] = useState({});

  useEffect(() => {
    const fetchCarsAndImages = async () => {
      setLoading(true);
      setError(null);
      try {
        const [carsRes, imagesRes] = await Promise.all([
          api.get("/CarListing", { params: { page, pageSize: PAGE_SIZE } }),
          api.get("/CarImage", { params: { page: 1, pageSize: 1000 } }),
        ]);
        setCars(carsRes.data);
        setCarImages(imagesRes.data);
      } catch (err) {
        setError("Failed to load cars or images.");
      } finally {
        setLoading(false);
      }
    };

    fetchCarsAndImages();
  }, [page]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndexes((prev) => {
        const next = { ...prev };
        cars.forEach((car) => {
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
  }, [cars, carImages]);

  const getCarImages = (carId) =>
    carImages.filter((img) => Number(img.carId) === Number(carId));

  const getCurrentImage = (carId) => {
    const images = getCarImages(carId);
    if (!images.length)
      return "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=800&q=80";
    const idx = slideIndexes[carId] || 0;
    return images[idx % images.length].imageUrl;
  };

  const handlePrev = () => setPage((p) => Math.max(1, p - 1));
  const handleNext = () => setPage((p) => p + 1);

  return (
    <div className="car-list-container">
      <div className="header-section">
        <h1 className="car-list-title">
          Premium Car Collection
          <span className="title-accent"></span>
        </h1>
        <p className="car-list-subtitle">
          Discover exceptional vehicles crafted for the extraordinary
        </p>
      </div>

      {loading ? (
        <LoadingSkeleton />
      ) : error ? (
        <div className="error-state">
          <div className="error-icon">⚠️</div>
          <h3>Oops! Something went wrong</h3>
          <p>{error}</p>
        </div>
      ) : (
        <>
          <div className="car-grid">
            {cars.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🚗</div>
                <h3>No cars available</h3>
                <p>Check back soon for new arrivals</p>
              </div>
            ) : (
              cars.map((car, idx) => (
                <div
                  key={car.id}
                  className="car-card"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="car-image-container">
                    <img
                      src={getCurrentImage(car.id) || "/placeholder.svg"}
                      alt={car.title}
                      className="car-image"
                    />

                    {/* Year badge */}
                    <div className="year-badge">
                      <Calendar size={14} />
                      {car.manufactureYear || "-"}
                    </div>

                    {/* Price tag */}
                    {car.price && (
                      <div className="price-tag">
                        {car.price} {car.currency || ""}
                      </div>
                    )}

                    {/* Carousel indicators */}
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
                        <span>Available</span>
                      </div>
                    </div>

                    <p className="car-description">
                      {car.description?.slice(0, 80)}
                      {car.description?.length > 80 ? "..." : ""}
                    </p>

                    <div className="car-actions">
                      <a
                        href=""
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-btn primary"
                      >
                        <Phone size={18} />
                        Contact
                      </a>
                      <Link
                        to={`/cars/${car.id}`}
                        className="action-btn secondary"
                      >
                        <Eye size={18} />
                        Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="pagination">
            <button
              onClick={handlePrev}
              disabled={page === 1}
              className="pagination-btn"
            >
              <ChevronLeft size={20} />
              Previous
            </button>

            <div className="page-info">
              <span className="page-number">{page}</span>
              <span className="page-label">of many</span>
            </div>

            <button
              onClick={handleNext}
              disabled={cars.length < PAGE_SIZE}
              className="pagination-btn"
            >
              Next
              <ChevronRight size={20} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CarList;
