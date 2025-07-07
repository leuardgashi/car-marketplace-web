import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiPhone, FiGlobe, FiEye, FiChevronLeft, FiChevronRight, FiMapPin, FiUsers } from "react-icons/fi";
import api, { API_BASE_URL } from "../../../services/Api";
import "./DealerList.css";

const PAGE_SIZE = 10;

const getDealerImageUrl = (dealerImage) => {
  if (!dealerImage) return "https://images.unsplash.com/photo-1511918984145-48de785d4c4e?auto=format&fit=crop&w=800&q=80";
  if (dealerImage.startsWith("http")) return dealerImage;
  const cleanPath = dealerImage.startsWith("/") ? dealerImage.slice(1) : dealerImage;
  return `${API_BASE_URL.replace(/\/$/, "")}/${cleanPath}`;
};

const LoadingSkeleton = () => (
  <div className="dealer-grid">
    {[...Array(6)].map((_, i) => (
      <div key={i} className="dealer-card-skeleton">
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

const DealerList = () => {
  const [dealers, setDealers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchDealers = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get("/Dealer", { params: { page, pageSize: PAGE_SIZE } });
        setDealers(res.data);
      } catch (err) {
        setError("Failed to load dealers.");
      } finally {
        setLoading(false);
      }
    };
    fetchDealers();
  }, [page]);

  const handlePrev = () => setPage((p) => Math.max(1, p - 1));
  const handleNext = () => setPage((p) => p + 1);

  return (
    <div className="dealer-list-container">
      <div className="header-section">
        <h1 className="dealer-list-title">
          Verified Dealers <span className="title-accent"></span>
        </h1>
        <p className="dealer-list-subtitle">
          Discover trusted dealerships and connect with professionals
        </p>
      </div>
      {loading ? (
        <LoadingSkeleton />
      ) : error ? (
        <div className="error-state">
          <div className="error-icon"><FiMapPin size={32} /></div>
          <h3>Oops! Something went wrong</h3>
          <p>{error}</p>
        </div>
      ) : (
        <>
          <div className="dealer-grid">
            {dealers.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon"><FiUsers size={32} /></div>
                <h3>No dealers available</h3>
                <p>Check back soon for new dealerships</p>
              </div>
            ) : (
              dealers.map((dealer, idx) => (
                <div
                  key={dealer.id}
                  className="dealer-card"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="dealer-image-container">
                    <img
                      src={getDealerImageUrl(dealer.dealerImage)}
                      alt={dealer.companyName}
                      className="dealer-image"
                    />
                  </div>
                  <div className="dealer-content">
                    <h3 className="dealer-title">{dealer.companyName || "Unnamed Dealer"}</h3>
                    <p className="dealer-description">
                      {dealer.description?.slice(0, 80)}{dealer.description?.length > 80 ? "..." : ""}
                    </p>
                    <div className="dealer-actions">
                      {dealer.website && (
                        <a href={dealer.website} target="_blank" rel="noopener noreferrer" className="action-btn primary">
                          <FiGlobe size={18} /> Website
                        </a>
                      )}
                      {dealer.phoneNumber && (
                        <a href={`tel:${dealer.phoneNumber}`} className="action-btn primary">
                          <FiPhone size={18} /> Call
                        </a>
                      )}
                      <Link to={`/dealers/${dealer.id}`} className="action-btn secondary">
                        <FiEye size={18} /> Details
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
              <FiChevronLeft size={20} /> Previous
            </button>
            <div className="page-info">
              <span className="page-number">{page}</span>
              <span className="page-label">of many</span>
            </div>
            <button
              onClick={handleNext}
              disabled={dealers.length < PAGE_SIZE}
              className="pagination-btn"
            >
              Next <FiChevronRight size={20} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default DealerList;
