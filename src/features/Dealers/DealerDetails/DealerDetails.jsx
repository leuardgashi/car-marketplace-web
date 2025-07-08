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
  <div className="dealer-car-card">
    <div className="dealer-car-image-container">
      <img
        src={
          car.primaryImage ||
          "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=800&q=80"
        }
        alt={car.title}
        className="dealer-car-image"
      />
      <div className="car-overlay">
        <Link to={`/cars/${car.id}`} className="car-view-btn">
          <FaCar size={16} />
          View Details
        </Link>
      </div>
    </div>
    <div className="dealer-car-content">
      <h4 className="dealer-car-title">{car.title}</h4>
      <div className="dealer-car-price">
        {car.price ? `${car.price} ${car.currency || ""}` : "Price on request"}
      </div>
      <div className="dealer-car-specs">
        <span className="spec-badge">{car.manufactureYear || "N/A"}</span>
        <span className="spec-badge">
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
      <div className="dealer-details-container">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <h3>Loading dealer details...</h3>
          <p>Please wait while we fetch the information</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dealer-details-container">
        <div className="error-state">
          <div className="error-icon">
            <BiError size={48} />
          </div>
          <h3>Something went wrong</h3>
          <p>{error}</p>
          <button className="back-btn" onClick={() => navigate(-1)}>
            <FiArrowLeft size={18} />
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!dealer) {
    return (
      <div className="dealer-details-container">
        <div className="empty-state">
          <div className="empty-icon">
            <FaCar size={48} />
          </div>
          <h3>Dealer not found</h3>
          <p>The dealer you're looking for doesn't exist</p>
          <button className="back-btn" onClick={() => navigate(-1)}>
            <FiArrowLeft size={18} />
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dealer-details-container">
      {/* Hero Section */}
      <div className="dealer-hero">
        <div className="hero-background">
          <img
            src={getDealerImageUrl(dealer.dealerImage) || "/placeholder.svg"}
            alt={dealer.companyName}
            className="hero-bg-image"
          />
          <div className="hero-overlay"></div>
        </div>

        <button className="back-btn-hero" onClick={() => navigate(-1)}>
          <FiArrowLeft size={20} />
          Back to Dealers
        </button>

        <div className="hero-content">
          <div className="dealer-avatar">
            <img
              src={getDealerImageUrl(dealer.dealerImage) || "/placeholder.svg"}
              alt={dealer.companyName}
              className="avatar-image"
            />
          </div>

          <div className="hero-info">
            <h1 className="dealer-name">
              {dealer.companyName || "Unnamed Dealer"}
            </h1>
            <div className="dealer-rating">
              <div className="rating-stars">
                {[...Array(5)].map((_, i) => (
                  <FiStar
                    key={i}
                    size={20}
                    className={i < 4 ? "star-filled" : "star-empty"}
                  />
                ))}
              </div>
              <span className="rating-text">4.8 (127 reviews)</span>
            </div>
            <p className="dealer-description">
              {dealer.description ||
                "Professional car dealership committed to excellence"}
            </p>

            <div className="hero-stats">
              <div className="stat-card">
                <FaCar size={24} />
                <div>
                  <span className="stat-number">{cars.length}</span>
                  <span className="stat-label">Cars Available</span>
                </div>
              </div>
              <div className="stat-card">
                <FiStar size={24} />
                <div>
                  <span className="stat-number">4.8</span>
                  <span className="stat-label">Rating</span>
                </div>
              </div>
              <div className="stat-card">
                <FiUser size={24} />
                <div>
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Customers</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="dealer-content">
        <div className="content-grid">
          {/* Contact Information */}
          <div className="info-card contact-card">
            <div className="card-header">
              <h2>Contact Information</h2>
              <div className="header-line"></div>
            </div>
            <div className="contact-list">
              {dealer.phoneNumber && (
                <div className="contact-item">
                  <div className="contact-icon">
                    <FiPhone size={20} />
                  </div>
                  <div className="contact-details">
                    <span className="contact-label">Phone</span>
                    <a
                      href={`tel:${dealer.phoneNumber}`}
                      className="contact-value"
                    >
                      {dealer.phoneNumber}
                    </a>
                  </div>
                </div>
              )}

              {dealer.email && (
                <div className="contact-item">
                  <div className="contact-icon">
                    <FiMail size={20} />
                  </div>
                  <div className="contact-details">
                    <span className="contact-label">Email</span>
                    <a
                      href={`mailto:${dealer.email}`}
                      className="contact-value"
                    >
                      {dealer.email}
                    </a>
                  </div>
                </div>
              )}

              {dealer.website && (
                <div className="contact-item">
                  <div className="contact-icon">
                    <FiGlobe size={20} />
                  </div>
                  <div className="contact-details">
                    <span className="contact-label">Website</span>
                    <a
                      href={dealer.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-value"
                    >
                      Visit Website
                    </a>
                  </div>
                </div>
              )}

              {address && address.streetAddress && (
                <div className="contact-item">
                  <div className="contact-icon">
                    <FiMapPin size={20} />
                  </div>
                  <div className="contact-details">
                    <span className="contact-label">Address</span>
                    <span className="contact-value">
                      {address.streetAddress}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Business Details */}
          <div className="info-card details-card">
            <div className="card-header">
              <h2>Business Details</h2>
              <div className="header-line"></div>
            </div>
            <div className="details-list">
              <div className="detail-row">
                <span className="detail-label">Business Hours</span>
                <span className="detail-value">
                  Mon-Fri: 9AM-6PM, Sat: 9AM-5PM
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Specialization</span>
                <span className="detail-value">Premium & Luxury Vehicles</span>
              </div>
              {dealer.taxId && (
                <div className="detail-row">
                  <span className="detail-label">Tax ID</span>
                  <span className="detail-value">{dealer.taxId}</span>
                </div>
              )}
              <div className="detail-row">
                <span className="detail-label">Member Since</span>
                <span className="detail-value">
                  {dealer.createdAt
                    ? new Date(dealer.createdAt).toLocaleDateString()
                    : "N/A"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Cars Section */}
        <div className="cars-section">
          <div className="section-header">
            <h2>Available Vehicles ({cars.length})</h2>
            <div className="header-line"></div>
          </div>

          {carsLoading ? (
            <div className="cars-loading">
              <div className="loading-spinner"></div>
              <p>Loading vehicles...</p>
            </div>
          ) : carsError ? (
            <div className="cars-error">
              <FaCar size={32} />
              <p>{carsError}</p>
            </div>
          ) : cars.length === 0 ? (
            <div className="cars-empty">
              <FaCar size={48} />
              <h3>No vehicles available</h3>
              <p>This dealer currently has no cars listed</p>
            </div>
          ) : (
            <div className="cars-grid">
              {cars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="action-section">
          <div className="action-buttons">
            {dealer.phoneNumber && (
              <a
                href={`tel:${dealer.phoneNumber}`}
                className="action-btn primary"
              >
                <FiPhone size={20} />
                Call Now
              </a>
            )}
            {dealer.email && (
              <a
                href={`mailto:${dealer.email}`}
                className="action-btn secondary"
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
                className="action-btn tertiary"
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
