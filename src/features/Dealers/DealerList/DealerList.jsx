import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FiPhone,
  FiGlobe,
  FiEye,
  FiChevronLeft,
  FiChevronRight,
  FiMapPin,
  FiUsers,
  FiStar,
} from "react-icons/fi";
import { FaCar } from "react-icons/fa";
import { BiError } from "react-icons/bi";
import api, { API_BASE_URL } from "../../../services/Api";
import "./DealerList.css";

const PAGE_SIZE = 8;

const getDealerImageUrl = (dealerImage) => {
  if (!dealerImage)
    return "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=800&q=80";
  if (dealerImage.startsWith("http")) return dealerImage;
  const cleanPath = dealerImage.startsWith("/")
    ? dealerImage.slice(1)
    : dealerImage;
  return `${API_BASE_URL.replace(/\/$/, "")}/${cleanPath}`;
};

const LoadingSkeleton = () => (
  <div className="dealer-list-grid">
    {[...Array(6)].map((_, i) => (
      <div key={i} className="dealer-list-card-skeleton">
        <div className="dealer-list-skeleton-image"></div>
        <div className="dealer-list-skeleton-content">
          <div className="dealer-list-skeleton-title"></div>
          <div className="dealer-list-skeleton-text"></div>
          <div className="dealer-list-skeleton-text short"></div>
          <div className="dealer-list-skeleton-buttons">
            <div className="dealer-list-skeleton-button"></div>
            <div className="dealer-list-skeleton-button"></div>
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
        const res = await api.get("/Dealer", {
          params: { page, pageSize: PAGE_SIZE },
        });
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
    <div className="dealer-list-page">
      {/* Hero Header */}
      <div className="dealer-list-hero-header">
        <div className="dealer-list-hero-background">
          <div className="dealer-list-floating-elements">
            <div className="dealer-list-floating-circle dealer-list-circle-1"></div>
            <div className="dealer-list-floating-circle dealer-list-circle-2"></div>
            <div className="dealer-list-floating-circle dealer-list-circle-3"></div>
          </div>
        </div>

        <div className="dealer-list-hero-content">
          <div className="dealer-list-hero-badge">
            <FiStar size={16} />
            <span>Verified Dealerships</span>
          </div>

          <h1 className="dealer-list-hero-title">
            Premium Car
            <span className="dealer-list-title-gradient"> Dealers</span>
          </h1>

          <p className="dealer-list-hero-subtitle">
            Connect with trusted professionals and discover exceptional vehicles
            from verified dealerships
          </p>

          <div className="dealer-list-hero-stats">
            <div className="dealer-list-stat-item">
              <div className="dealer-list-stat-number">50+</div>
              <div className="dealer-list-stat-label">Verified Dealers</div>
            </div>
            <div className="dealer-list-stat-divider"></div>
            <div className="dealer-list-stat-item">
              <div className="dealer-list-stat-number">1000+</div>
              <div className="dealer-list-stat-label">Premium Cars</div>
            </div>
            <div className="dealer-list-stat-divider"></div>
            <div className="dealer-list-stat-item">
              <div className="dealer-list-stat-number">24/7</div>
              <div className="dealer-list-stat-label">Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="dealer-list-main-content">
        {loading ? (
          <LoadingSkeleton />
        ) : error ? (
          <div className="dealer-list-error-state">
            <div className="dealer-list-error-icon">
              <BiError size={48} />
            </div>
            <h3>Oops! Something went wrong</h3>
            <p>{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="dealer-list-retry-btn"
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            <div className="dealer-list-grid">
              {dealers.length === 0 ? (
                <div className="dealer-list-empty-state">
                  <div className="dealer-list-empty-icon">
                    <FiUsers size={48} />
                  </div>
                  <h3>No dealers available</h3>
                  <p>Check back soon for new dealerships</p>
                </div>
              ) : (
                dealers.map((dealer, idx) => (
                  <div
                    key={dealer.id}
                    className="dealer-list-card"
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  >
                    <div className="dealer-list-image-container">
                      <img
                        src={
                          getDealerImageUrl(dealer.dealerImage) ||
                          "/placeholder.svg"
                        }
                        alt={dealer.companyName}
                        className="dealer-list-image"
                      />
                      <div className="dealer-list-image-overlay">
                        <div className="dealer-list-overlay-content">
                          <div className="dealer-list-rating">
                            <div className="dealer-list-rating-stars">
                              {[...Array(5)].map((_, i) => (
                                <FiStar
                                  key={i}
                                  size={14}
                                  className={
                                    i < 4
                                      ? "dealer-list-star-filled"
                                      : "dealer-list-star-empty"
                                  }
                                />
                              ))}
                            </div>
                            <span className="dealer-list-rating-text">4.8</span>
                          </div>
                        </div>
                      </div>

                      {/* Status Badge */}
                      <div className="dealer-list-status-badge dealer-list-status-badge-verified">
                        <FiStar size={12} />
                        Verified
                      </div>
                    </div>

                    <div className="dealer-list-content">
                      <div className="dealer-list-header">
                        <h3 className="dealer-list-title">
                          {dealer.companyName || "Unnamed Dealer"}
                        </h3>
                        <div className="dealer-list-stats">
                          <div className="dealer-list-stat-badge">
                            <FaCar size={14} />
                            <span>25+ Cars</span>
                          </div>
                        </div>
                      </div>

                      <p className="dealer-list-description">
                        {dealer.description?.slice(0, 100)}
                        {dealer.description?.length > 100 ? "..." : ""}
                      </p>

                      <div className="dealer-list-info">
                        {dealer.phoneNumber && (
                          <div className="dealer-list-info-item">
                            <FiPhone size={14} />
                            <span>{dealer.phoneNumber}</span>
                          </div>
                        )}
                        <div className="dealer-list-info-item">
                          <FiMapPin size={14} />
                          <span>Available Now</span>
                        </div>
                      </div>

                      <div className="dealer-list-actions">
                        <Link
                          to={`/dealers/${dealer.id}`}
                          className="dealer-list-action-btn primary"
                        >
                          <FiEye size={16} />
                          View Details
                        </Link>

                        <div className="dealer-list-secondary-actions">
                          {dealer.phoneNumber && (
                            <a
                              href={`tel:${dealer.phoneNumber}`}
                              className="dealer-list-action-btn secondary"
                            >
                              <FiPhone size={16} />
                            </a>
                          )}
                          {dealer.website && (
                            <a
                              href={dealer.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="dealer-list-action-btn secondary"
                            >
                              <FiGlobe size={16} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Pagination */}
            <div className="dealer-list-pagination">
              <button
                onClick={handlePrev}
                disabled={page === 1}
                className="dealer-list-pagination-btn"
              >
                <FiChevronLeft size={20} />
                Previous
              </button>

              <div className="dealer-list-page-info">
                <span className="dealer-list-page-number">{page}</span>
                <span className="dealer-list-page-label">of many</span>
              </div>

              <button
                onClick={handleNext}
                disabled={dealers.length < PAGE_SIZE}
                className="dealer-list-pagination-btn"
              >
                Next
                <FiChevronRight size={20} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DealerList;
