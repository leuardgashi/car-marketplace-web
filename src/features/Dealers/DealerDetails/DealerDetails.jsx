import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FiPhone, FiGlobe, FiMapPin, FiUser, FiHash, FiCalendar, FiArrowLeft, FiTruck } from "react-icons/fi";
import api, { API_BASE_URL } from "../../../services/Api";
import "./DealerDetails.css";

const CarCard = ({ car }) => (
  <div className="dealer-car-card">
    <div className="dealer-car-image-container">
      <img
        src={car.primaryImage || "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=800&q=80"}
        alt={car.title}
        className="dealer-car-image"
      />
    </div>
    <div className="dealer-car-content">
      <h4 className="dealer-car-title">{car.title}</h4>
      <div className="dealer-car-actions">
        <Link to={`/cars/${car.id}`} className="action-btn secondary">
          <FiTruck size={16} /> Details
        </Link>
      </div>
    </div>
  </div>
);

const getDealerImageUrl = (dealerImage) => {
  if (!dealerImage) return "https://images.unsplash.com/photo-1511918984145-48de785d4c4e?auto=format&fit=crop&w=800&q=80";
  if (dealerImage.startsWith("http")) return dealerImage;
  // Remove leading slash if present to avoid double slash
  const cleanPath = dealerImage.startsWith("/") ? dealerImage.slice(1) : dealerImage;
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
        // Fetch address if addressId exists
        if (res.data.addressId) {
          try {
            // Correct endpoint for address fetch
            const addrRes = await api.get(`/Address/${res.data.addressId}`);
            setAddress(addrRes.data);
          } catch (err) {
            setAddress({ streetAddress: 'Address not found' });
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
        // Try to fetch all cars and filter by dealerId (if no direct endpoint)
        const res = await api.get("/CarListing", { params: { page: 1, pageSize: 1000 } });
        // Find car images
        const imagesRes = await api.get("/CarImage", { params: { page: 1, pageSize: 1000 } });
        const carsForDealer = res.data.filter((car) => Number(car.dealerId) === Number(id));
        // Attach primary image to each car
        const carsWithImages = carsForDealer.map((car) => {
          const primaryImage = imagesRes.data.find(
            (img) => Number(img.carId) === Number(car.id) && img.isPrimary === true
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
        <div className="dealer-details-skeleton">
          <div className="skeleton-image"></div>
          <div className="skeleton-content">
            <div className="skeleton-title"></div>
            <div className="skeleton-text"></div>
            <div className="skeleton-text short"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dealer-details-container">
        <div className="error-state">
          <div className="error-icon"><FiMapPin size={32} /></div>
          <h3>Oops! Something went wrong</h3>
          <p>{error}</p>
          <button className="back-btn" onClick={() => navigate(-1)}>
            <FiArrowLeft size={18} /> Back
          </button>
        </div>
      </div>
    );
  }

  if (!dealer) {
    return (
      <div className="dealer-details-container">
        <div className="empty-state">
          <div className="empty-icon"><FiTruck size={32} /></div>
          <h3>Dealer not found</h3>
          <button className="back-btn" onClick={() => navigate(-1)}>
            <FiArrowLeft size={18} /> Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dealer-details-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <FiArrowLeft size={18} /> Back to Dealers
      </button>
      <div className="dealer-details-card">
        <div className="dealer-details-image-container">
          <img
            src={getDealerImageUrl(dealer.dealerImage)}
            alt={dealer.companyName}
            className="dealer-details-image"
          />
        </div>
        <div className="dealer-details-content">
          <h2 className="dealer-details-title">{dealer.companyName || "Unnamed Dealer"}</h2>
          <p className="dealer-details-description">{dealer.description}</p>
          <div className="dealer-details-info">
            {dealer.website && (
              <div className="info-item">
                <FiGlobe size={18} />
                <a href={dealer.website} target="_blank" rel="noopener noreferrer">
                  {dealer.website}
                </a>
              </div>
            )}
            {dealer.phoneNumber && (
              <div className="info-item">
                <FiPhone size={18} />
                <a href={`tel:${dealer.phoneNumber}`}>{dealer.phoneNumber}</a>
              </div>
            )}
            {dealer.taxId && (
              <div className="info-item">
                <FiHash size={18} /> Tax ID: {dealer.taxId}
              </div>
            )}
            {dealer.createdAt && (
              <div className="info-item">
                <FiCalendar size={18} /> Created: {new Date(dealer.createdAt).toLocaleDateString()}
              </div>
            )}
            {dealer.updatedAt && (
              <div className="info-item">
                <FiCalendar size={18} /> Updated: {new Date(dealer.updatedAt).toLocaleDateString()}
              </div>
            )}
            {address && address.streetAddress && (
              <div className="info-item">
                <FiMapPin size={18} /> {address.streetAddress}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="dealer-cars-section">
        <h3 className="dealer-cars-title"><FiTruck size={20} /> Cars from this dealer</h3>
        {carsLoading ? (
          <div className="dealer-cars-loading">Loading cars...</div>
        ) : carsError ? (
          <div className="dealer-cars-error">{carsError}</div>
        ) : cars.length === 0 ? (
          <div className="dealer-cars-empty">No cars found for this dealer.</div>
        ) : (
          <div className="dealer-cars-grid">
            {cars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DealerDetails;
