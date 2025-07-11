import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  FiPhone,
  FiGlobe,
  FiMapPin,
  FiUser,
  FiArrowLeft,
  FiMail,
  FiStar,
} from "react-icons/fi";
import { FaCar } from "react-icons/fa";
import { BiError } from "react-icons/bi";
import api, { API_BASE_URL } from "../../../services/Api";
import "./DealerDetails.css";

const CarCard = ({ car }) => (
  <div className="dealer-details-car-card">
    <div className="dealer-details-car-image-container">
      <img
        src={
          car.primaryImage ||
          "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=800&q=80"
        }
        alt={car.title}
        className="dealer-details-car-image"
      />
      <div className="dealer-details-car-overlay">
        <Link to={`/cars/${car.id}`} className="dealer-details-car-view-btn">
          <FaCar size={16} />
          View Details
        </Link>
      </div>
    </div>
    <div className="dealer-details-car-content">
      <h4 className="dealer-details-car-title">{car.title}</h4>
      <div className="dealer-details-car-price">
        {car.price ? `${car.price} ${car.currency || ""}` : "Price on request"}
      </div>
      <div className="dealer-details-car-specs">
        <span className="dealer-details-spec-badge">
          {car.manufactureYear || "N/A"}
        </span>
        <span className="dealer-details-spec-badge">
          {car.mileageKm ? `${car.mileageKm}km` : "N/A"}
        </span>
      </div>
    </div>
  </div>
);

const getDealerImageUrl = (dealerImage) => {
  if (!dealerImage)
    return "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=800&q=80";
  if (dealerImage.startsWith("http")) return dealerImage;
  const cleanPath = dealerImage.startsWith("/")
    ? dealerImage.slice(1)
    : dealerImage;
  return `${API_BASE_URL.replace(/\/$/, "")}/${cleanPath}`;
};

const DealerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [dealer, setDealer] = useState(null);
  const [address, setAddress] = useState(null);
  const [cars, setCars] = useState([]);
  const [carsLoading, setCarsLoading] = useState(true);
  const [carsError, setCarsError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDealer = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get(`/Dealer/${id}`);
        setDealer(res.data);
        if (res.data.addressId) {
          try {
            const addrRes = await api.get(`/Address/${res.data.addressId}`);
            setAddress(addrRes.data);
          } catch (err) {
            setAddress({ streetAddress: "Address not found" });
          }
        } else {
          setAddress(null);
        }
      } catch (err) {
        setError("Failed to load dealer details.");
      } finally {
        setLoading(false);
      }
    };
    fetchDealer();
  }, [id]);

  useEffect(() => {
    const fetchCars = async () => {
      setCarsLoading(true);
      setCarsError(null);
      try {
        const res = await api.get("/CarListing", {
          params: { page: 1, pageSize: 1000 },
        });
        const imagesRes = await api.get("/CarImage", {
          params: { page: 1, pageSize: 1000 },
        });
        const carsForDealer = res.data.filter(
          (car) => Number(car.dealerId) === Number(id)
        );
        const carsWithImages = carsForDealer.map((car) => {
          const primaryImage = imagesRes.data.find(
            (img) =>
              Number(img.carId) === Number(car.id) && img.isPrimary === true
          );
          return {
            ...car,
            primaryImage: primaryImage?.imageUrl,
          };
        });
        setCars(carsWithImages);
      } catch (err) {
        setCarsError("Failed to load cars for this dealer.");
      } finally {
        setCarsLoading(false);
      }
    };
    fetchCars();
  }, [id]);

  if (loading) {
    return (
      <div className="dealer-details-page">
        <div className="dealer-details-loading-state">
          <div className="dealer-details-loading-spinner"></div>
          <h3>Loading dealer details...</h3>
          <p>Please wait while we fetch the information</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dealer-details-page">
        <div className="dealer-details-error-state">
          <div className="dealer-details-error-icon">
            <BiError size={48} />
          </div>
          <h3>Something went wrong</h3>
          <p>{error}</p>
          <button
            className="dealer-details-back-btn"
            onClick={() => navigate(-1)}
          >
            <FiArrowLeft size={18} />
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!dealer) {
    return (
      <div className="dealer-details-page">
        <div className="dealer-details-empty-state">
          <div className="dealer-details-empty-icon">
            <FaCar size={48} />
          </div>
          <h3>Dealer not found</h3>
          <p>The dealer you're looking for doesn't exist</p>
          <button
            className="dealer-details-back-btn"
            onClick={() => navigate(-1)}
          >
            <FiArrowLeft size={18} />
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dealer-details-page">
      {/* Hero Section */}
      <div className="dealer-details-hero">
        <div className="dealer-details-hero-background">
          <img
            src={getDealerImageUrl(dealer.dealerImage) || "/placeholder.svg"}
            alt={dealer.companyName}
            className="dealer-details-hero-bg-image"
          />
          <div className="dealer-details-hero-overlay"></div>
        </div>

        <button
          className="dealer-details-back-btn-hero"
          onClick={() => navigate(-1)}
        >
          <FiArrowLeft size={20} />
          Back to Dealers
        </button>

        <div className="dealer-details-hero-content">
          <div className="dealer-details-avatar">
            <img
              src={getDealerImageUrl(dealer.dealerImage) || "/placeholder.svg"}
              alt={dealer.companyName}
              className="dealer-details-avatar-image"
            />
          </div>

          <div className="dealer-details-hero-info">
            <h1 className="dealer-details-name">
              {dealer.companyName || "Unnamed Dealer"}
            </h1>
            <div className="dealer-details-rating">
              <div className="dealer-details-rating-stars">
                {[...Array(5)].map((_, i) => (
                  <FiStar
                    key={i}
                    size={20}
                    className={
                      i < 4
                        ? "dealer-details-star-filled"
                        : "dealer-details-star-empty"
                    }
                  />
                ))}
              </div>
              <span className="dealer-details-rating-text">
                4.8 (127 reviews)
              </span>
            </div>
            <p className="dealer-details-description">
              {dealer.description ||
                "Professional car dealership committed to excellence"}
            </p>

            <div className="dealer-details-hero-stats">
              <div className="dealer-details-stat-card">
                <FaCar size={24} />
                <div>
                  <span className="dealer-details-stat-number">
                    {cars.length}
                  </span>
                  <span className="dealer-details-stat-label">
                    Cars Available
                  </span>
                </div>
              </div>
              <div className="dealer-details-stat-card">
                <FiStar size={24} />
                <div>
                  <span className="dealer-details-stat-number">4.8</span>
                  <span className="dealer-details-stat-label">Rating</span>
                </div>
              </div>
              <div className="dealer-details-stat-card">
                <FiUser size={24} />
                <div>
                  <span className="dealer-details-stat-number">500+</span>
                  <span className="dealer-details-stat-label">Customers</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="dealer-details-content">
        <div className="dealer-details-content-grid">
          {/* Contact Information */}
          <div className="dealer-details-info-card contact-card">
            <div className="dealer-details-card-header">
              <h2>Contact Information</h2>
              <div className="dealer-details-header-line"></div>
            </div>
            <div className="dealer-details-contact-list">
              {dealer.phoneNumber && (
                <div className="dealer-details-contact-item">
                  <div className="dealer-details-contact-icon">
                    <FiPhone size={20} />
                  </div>
                  <div className="dealer-details-contact-details">
                    <span className="dealer-details-contact-label">Phone</span>
                    <a
                      href={`tel:${dealer.phoneNumber}`}
                      className="dealer-details-contact-value"
                    >
                      {dealer.phoneNumber}
                    </a>
                  </div>
                </div>
              )}

              {dealer.email && (
                <div className="dealer-details-contact-item">
                  <div className="dealer-details-contact-icon">
                    <FiMail size={20} />
                  </div>
                  <div className="dealer-details-contact-details">
                    <span className="dealer-details-contact-label">Email</span>
                    <a
                      href={`mailto:${dealer.email}`}
                      className="dealer-details-contact-value"
                    >
                      {dealer.email}
                    </a>
                  </div>
                </div>
              )}

              {dealer.website && (
                <div className="dealer-details-contact-item">
                  <div className="dealer-details-contact-icon">
                    <FiGlobe size={20} />
                  </div>
                  <div className="dealer-details-contact-details">
                    <span className="dealer-details-contact-label">
                      Website
                    </span>
                    <a
                      href={dealer.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dealer-details-contact-value"
                    >
                      Visit Website
                    </a>
                  </div>
                </div>
              )}

              {address && address.streetAddress && (
                <div className="dealer-details-contact-item">
                  <div className="dealer-details-contact-icon">
                    <FiMapPin size={20} />
                  </div>
                  <div className="dealer-details-contact-details">
                    <span className="dealer-details-contact-label">
                      Address
                    </span>
                    <span className="dealer-details-contact-value">
                      {address.streetAddress}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Business Details */}
          <div className="dealer-details-info-card details-card">
            <div className="dealer-details-card-header">
              <h2>Business Details</h2>
              <div className="dealer-details-header-line"></div>
            </div>
            <div className="dealer-details-list">
              <div className="dealer-details-row">
                <span className="dealer-details-label">Business Hours</span>
                <span className="dealer-details-value">
                  Mon-Fri: 9AM-6PM, Sat: 9AM-5PM
                </span>
              </div>
              <div className="dealer-details-row">
                <span className="dealer-details-label">Specialization</span>
                <span className="dealer-details-value">
                  Premium & Luxury Vehicles
                </span>
              </div>
              {dealer.taxId && (
                <div className="dealer-details-row">
                  <span className="dealer-details-label">Tax ID</span>
                  <span className="dealer-details-value">{dealer.taxId}</span>
                </div>
              )}
              <div className="dealer-details-row">
                <span className="dealer-details-label">Member Since</span>
                <span className="dealer-details-value">
                  {dealer.createdAt
                    ? new Date(dealer.createdAt).toLocaleDateString()
                    : "N/A"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Cars Section */}
        <div className="dealer-details-cars-section">
          <div className="dealer-details-section-header">
            <h2>Available Vehicles ({cars.length})</h2>
            <div className="dealer-details-header-line"></div>
          </div>

          {carsLoading ? (
            <div className="dealer-details-cars-loading">
              <div className="dealer-details-loading-spinner"></div>
              <p>Loading vehicles...</p>
            </div>
          ) : carsError ? (
            <div className="dealer-details-cars-error">
              <FaCar size={32} />
              <p>{carsError}</p>
            </div>
          ) : cars.length === 0 ? (
            <div className="dealer-details-cars-empty">
              <FaCar size={48} />
              <h3>No vehicles available</h3>
              <p>This dealer currently has no cars listed</p>
            </div>
          ) : (
            <div className="dealer-details-cars-grid">
              {cars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="dealer-details-action-section">
          <div className="dealer-details-action-buttons">
            {dealer.phoneNumber && (
              <a
                href={`tel:${dealer.phoneNumber}`}
                className="dealer-details-action-btn primary"
              >
                <FiPhone size={20} />
                Call Now
              </a>
            )}
            {dealer.email && (
              <a
                href={`mailto:${dealer.email}`}
                className="dealer-details-action-btn secondary"
              >
                <FiMail size={20} />
                Send Email
              </a>
            )}
            {dealer.website && (
              <a
                href={dealer.website}
                target="_blank"
                rel="noopener noreferrer"
                className="dealer-details-action-btn tertiary"
              >
                <FiGlobe size={20} />
                Visit Website
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DealerDetails;
