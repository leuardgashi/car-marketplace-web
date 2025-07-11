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
import { FaCar } from "react-icons/fa";
import { BiError } from "react-icons/bi";
import { Link } from "react-router-dom";
import api from "../../../services/Api";
import "./CarList.css";

const PAGE_SIZE = 9;

const LoadingSkeleton = () => (
  <div className="car-list-grid">
    {[...Array(6)].map((_, i) => (
      <div key={i} className="car-list-card-skeleton">
        <div className="car-list-skeleton-image"></div>
        <div className="car-list-skeleton-content">
          <div className="car-list-skeleton-title"></div>
          <div className="car-list-skeleton-text"></div>
          <div className="car-list-skeleton-text short"></div>
          <div className="car-list-skeleton-buttons">
            <div className="car-list-skeleton-button"></div>
            <div className="car-list-skeleton-button"></div>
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

  const getPrimaryImage = (carId) => {
    const primaryImage = carImages.find(
      (img) => Number(img.carId) === Number(carId) && img.isPrimary === true
    );
    return (
      primaryImage?.imageUrl ||
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=800&q=80"
    );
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
        <div className="car-list-error-state">
          <div className="car-list-error-icon">
            <BiError />
          </div>
          <h3>Oops! Something went wrong</h3>
          <p>{error}</p>
        </div>
      ) : (
        <>
          <div className="car-list-grid">
            {cars.length === 0 ? (
              <div className="car-list-empty-state">
                <div className="car-list-empty-icon">
                  <FaCar />
                </div>
                <h3>No cars available</h3>
                <p>Check back soon for new arrivals</p>
              </div>
            ) : (
              cars.map((car, idx) => (
                <div
                  key={car.id}
                  className="car-list-card"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="car-list-image-container">
                    <img
                      src={getPrimaryImage(car.id)}
                      alt={car.title}
                      className="car-list-image"
                    />

                    {/* Year badge */}
                    <div className="car-list-year-badge">
                      <Calendar size={14} />
                      {car.manufactureYear || "-"}
                    </div>

                    {/* Price tag */}
                    {car.price && (
                      <div className="car-list-price-tag">
                        {car.price} {car.currency || ""}
                      </div>
                    )}
                  </div>

                  <div className="car-list-content">
                    <h3 className="car-list-title">{car.title}</h3>

                    <div className="car-list-specs">
                      <div className="car-list-spec-item">
                        <Car size={16} />
                        <span>
                          {car.mileageKm
                            ? `${car.mileageKm} km`
                            : "Mileage N/A"}
                        </span>
                      </div>
                      <div className="car-list-spec-item">
                        <MapPin size={16} />
                        <span>Available</span>
                      </div>
                    </div>

                    <p className="car-list-description">
                      {car.description?.slice(0, 80)}
                      {car.description?.length > 80 ? "..." : ""}
                    </p>

                    <div className="car-list-actions">
                      <a
                        href="/"
                        rel="noopener noreferrer"
                        className="car-list-action-btn primary"
                      >
                        <Phone size={18} />
                        Contact
                      </a>
                      <Link
                        to={`/cars/${car.id}`}
                        className="car-list-action-btn secondary"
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

          <div className="car-list-pagination">
            <button
              onClick={handlePrev}
              disabled={page === 1}
              className="car-list-pagination-btn"
            >
              <ChevronLeft size={20} />
              Previous
            </button>

            <div className="car-list-page-info">
              <span className="car-list-page-number">{page}</span>
              <span className="car-list-page-label">of many</span>
            </div>

            <button
              onClick={handleNext}
              disabled={cars.length < PAGE_SIZE}
              className="car-list-pagination-btn"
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
