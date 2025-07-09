import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiPhone,
  FiMail,
  FiMapPin,
  FiCalendar,
  FiSettings,
  FiEye,
  FiHeart,
  FiShare2,
  FiStar,
} from "react-icons/fi";
import { FaCar, FaGasPump, FaTachometerAlt, FaCogs } from "react-icons/fa";
import { BiError } from "react-icons/bi";
import api from "../../../services/Api";
import "./CarDetails.css";

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [carImages, setCarImages] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchCarAndImages = async () => {
      setLoading(true);
      setError(null);
      try {
        const [carRes, imagesRes] = await Promise.all([
          api.get(`/CarListing/${id}`),
          api.get(`/CarImage`, { params: { page: 1, pageSize: 1000 } }),
        ]);
        setCar(carRes.data);
        const carSpecificImages = imagesRes.data.filter(
          (img) => Number(img.carId) === Number(id)
        );
        setCarImages(carSpecificImages);
      } catch (err) {
        setError("Failed to load car details.");
      } finally {
        setLoading(false);
      }
    };
    fetchCarAndImages();
  }, [id]);

  const getMainImage = () => {
    if (!carImages.length)
      return "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=800&q=80";
    return carImages[currentImageIndex]?.imageUrl || carImages[0]?.imageUrl;
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? carImages.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === carImages.length - 1 ? 0 : prev + 1
    );
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: car.title,
        text: `Check out this ${car.title}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      // You could add a toast notification here
    }
  };

  if (loading) {
    return (
      <div className="car-details-page">
        <div className="car-details-loading">
          <div className="car-details-spinner"></div>
          <h3>Loading car details...</h3>
          <p>Please wait while we fetch the information</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="car-details-page">
        <div className="car-details-error">
          <div className="car-details-error-icon">
            <BiError size={48} />
          </div>
          <h3>Something went wrong</h3>
          <p>{error}</p>
          <button className="car-details-back-btn" onClick={() => navigate(-1)}>
            <FiArrowLeft size={18} />
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="car-details-page">
        <div className="car-details-empty">
          <div className="car-details-empty-icon">
            <FaCar size={48} />
          </div>
          <h3>Car not found</h3>
          <p>The car you're looking for doesn't exist</p>
          <button className="car-details-back-btn" onClick={() => navigate(-1)}>
            <FiArrowLeft size={18} />
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="car-details-page">
      {/* Simple Header */}
      <div className="car-details-header">
        <button
          className="car-details-back-button"
          onClick={() => navigate(-1)}
        >
          <FiArrowLeft size={20} />
          Back to Cars
        </button>

        <div className="car-details-actions">
          <button
            className={`car-details-action-icon ${
              isFavorite ? "car-details-favorite-active" : ""
            }`}
            onClick={() => setIsFavorite(!isFavorite)}
          >
            <FiHeart size={20} />
          </button>
          <button className="car-details-action-icon" onClick={handleShare}>
            <FiShare2 size={20} />
          </button>
        </div>
      </div>

      {/* Simple Title Section */}
      <div className="car-details-title-section">
        <div className="car-details-badge">
          <FiStar size={16} />
          <span>Premium Vehicle</span>
        </div>
        <h1 className="car-details-main-title">{car.title}</h1>
        <div className="car-details-price-display">
          {car.price ? (
            <span className="car-details-price-amount">
              {car.price} {car.currency || ""}
            </span>
          ) : (
            <span className="car-details-price-amount">Price on Request</span>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="car-details-main-content">
        <div className="car-details-content-grid">
          {/* Image Gallery */}
          <div className="car-details-gallery">
            <div className="car-details-main-image-container">
              <img
                src={getMainImage() || "/placeholder.svg"}
                alt={car.title}
                className="car-details-main-image"
              />
              {carImages.length > 1 && (
                <>
                  <button
                    className="car-details-nav-btn car-details-nav-prev"
                    onClick={handlePrevImage}
                  >
                    <FiArrowLeft size={20} />
                  </button>
                  <button
                    className="car-details-nav-btn car-details-nav-next"
                    onClick={handleNextImage}
                  >
                    <FiArrowLeft
                      size={20}
                      style={{ transform: "rotate(180deg)" }}
                    />
                  </button>
                </>
              )}
              <div className="car-details-image-counter">
                {currentImageIndex + 1} / {carImages.length || 1}
              </div>
            </div>

            {carImages.length > 1 && (
              <div className="car-details-thumbnail-gallery">
                {carImages.map((image, index) => (
                  <button
                    key={image.id}
                    className={`car-details-thumbnail ${
                      index === currentImageIndex
                        ? "car-details-thumbnail-active"
                        : ""
                    }`}
                    onClick={() => setCurrentImageIndex(index)}
                  >
                    <img
                      src={image.imageUrl || "/placeholder.svg"}
                      alt={`View ${index + 1}`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Car Information */}
          <div className="car-details-info-section">
            <div className="car-details-info-card">
              <div className="car-details-card-header">
                <h2>Vehicle Overview</h2>
                <div className="car-details-header-line"></div>
              </div>

              <div className="car-details-description">
                <p>{car.description || "No description available."}</p>
              </div>

              <div className="car-details-specs-grid">
                <div className="car-details-spec-item">
                  <div className="car-details-spec-icon">
                    <FiCalendar size={20} />
                  </div>
                  <div className="car-details-spec-details">
                    <span className="car-details-spec-label">
                      First Registration
                    </span>
                    <span className="car-details-spec-value">
                      {car.firstRegistrationDate
                        ? new Date(
                            car.firstRegistrationDate
                          ).toLocaleDateString()
                        : "N/A"}
                    </span>
                  </div>
                </div>

                <div className="car-details-spec-item">
                  <div className="car-details-spec-icon">
                    <FaTachometerAlt size={20} />
                  </div>
                  <div className="car-details-spec-details">
                    <span className="car-details-spec-label">Mileage</span>
                    <span className="car-details-spec-value">
                      {car.mileageKm ? `${car.mileageKm} km` : "N/A"}
                    </span>
                  </div>
                </div>

                <div className="car-details-spec-item">
                  <div className="car-details-spec-icon">
                    <FaCogs size={20} />
                  </div>
                  <div className="car-details-spec-details">
                    <span className="car-details-spec-label">Power</span>
                    <span className="car-details-spec-value">
                      {car.powerHp ? `${car.powerHp} HP` : "N/A"}
                    </span>
                  </div>
                </div>

                <div className="car-details-spec-item">
                  <div className="car-details-spec-icon">
                    <FaGasPump size={20} />
                  </div>
                  <div className="car-details-spec-details">
                    <span className="car-details-spec-label">Engine Size</span>
                    <span className="car-details-spec-value">
                      {car.engineSize ? `${car.engineSize} L` : "N/A"}
                    </span>
                  </div>
                </div>

                <div className="car-details-spec-item">
                  <div className="car-details-spec-icon">
                    <FiSettings size={20} />
                  </div>
                  <div className="car-details-spec-details">
                    <span className="car-details-spec-label">Color</span>
                    <span className="car-details-spec-value">
                      {car.color || "N/A"}
                    </span>
                  </div>
                </div>

                <div className="car-details-spec-item">
                  <div className="car-details-spec-icon">
                    <FaCar size={20} />
                  </div>
                  <div className="car-details-spec-details">
                    <span className="car-details-spec-label">Doors</span>
                    <span className="car-details-spec-value">
                      {car.doors || "N/A"}
                    </span>
                  </div>
                </div>

                <div className="car-details-spec-item">
                  <div className="car-details-spec-icon">
                    <FiEye size={20} />
                  </div>
                  <div className="car-details-spec-details">
                    <span className="car-details-spec-label">Seats</span>
                    <span className="car-details-spec-value">
                      {car.seats || "N/A"}
                    </span>
                  </div>
                </div>

                <div className="car-details-spec-item">
                  <div className="car-details-spec-icon">
                    <FiSettings size={20} />
                  </div>
                  <div className="car-details-spec-details">
                    <span className="car-details-spec-label">VIN</span>
                    <span className="car-details-spec-value">
                      {car.vin || "N/A"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Section */}
            <div className="car-details-contact-card">
              <div className="car-details-card-header">
                <h2>Contact Seller</h2>
                <div className="car-details-header-line"></div>
              </div>

              <div className="car-details-contact-actions">
                <button className="car-details-contact-btn car-details-contact-primary">
                  <FiPhone size={20} />
                  <div>
                    <span className="car-details-btn-title">Call Now</span>
                    <span className="car-details-btn-subtitle">
                      Speak directly with seller
                    </span>
                  </div>
                </button>

                <button className="car-details-contact-btn car-details-contact-secondary">
                  <FiMail size={20} />
                  <div>
                    <span className="car-details-btn-title">Send Message</span>
                    <span className="car-details-btn-subtitle">
                      Get more information
                    </span>
                  </div>
                </button>

                <button className="car-details-contact-btn car-details-contact-tertiary">
                  <FiMapPin size={20} />
                  <div>
                    <span className="car-details-btn-title">View Location</span>
                    <span className="car-details-btn-subtitle">
                      Find on map
                    </span>
                  </div>
                </button>
              </div>

              <div className="car-details-seller-info">
                <div className="car-details-seller-badge">
                  <FiStar size={16} />
                  <span>Verified Seller</span>
                </div>
                <p className="car-details-seller-note">
                  This vehicle is listed by a verified dealer with excellent
                  ratings.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="car-details-additional-info">
          <div className="car-details-info-tabs">
            <div className="car-details-tab-content">
              <h3>Vehicle History</h3>
              <div className="car-details-history-timeline">
                <div className="car-details-timeline-item">
                  <div className="car-details-timeline-dot"></div>
                  <div className="car-details-timeline-content">
                    <h4>Listed</h4>
                    <p>
                      {car.createdAt
                        ? new Date(car.createdAt).toLocaleDateString()
                        : "Recently"}
                    </p>
                  </div>
                </div>
                <div className="car-details-timeline-item">
                  <div className="car-details-timeline-dot"></div>
                  <div className="car-details-timeline-content">
                    <h4>Last Updated</h4>
                    <p>
                      {car.updatedAt
                        ? new Date(car.updatedAt).toLocaleDateString()
                        : "Recently"}
                    </p>
                  </div>
                </div>
                <div className="car-details-timeline-item">
                  <div className="car-details-timeline-dot car-details-timeline-active"></div>
                  <div className="car-details-timeline-content">
                    <h4>Status</h4>
                    <p>{car.isActive ? "Available" : "Not Available"}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
