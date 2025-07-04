import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../../services/Api";
import "./CarList.css";

const PAGE_SIZE = 10;
const AUTO_SLIDE_INTERVAL = 2500;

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
        cars.forEach(car => {
          const images = carImages.filter(img => Number(img.carId) === Number(car.id));
          if (images.length > 1) {
            next[car.id] = typeof next[car.id] === "number" ? (next[car.id] + 1) % images.length : 1;
          }
        });
        return next;
      });
    }, AUTO_SLIDE_INTERVAL);
    return () => clearInterval(interval);
  }, [cars, carImages]);

  const getCarImages = (carId) => carImages.filter(img => Number(img.carId) === Number(carId));
  const getCurrentImage = (carId) => {
    const images = getCarImages(carId);
    if (!images.length) return "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=400&q=80";
    const idx = slideIndexes[carId] || 0;
    return images[idx % images.length].imageUrl;
  };

  const handlePrev = () => setPage((p) => Math.max(1, p - 1));
  const handleNext = () => setPage((p) => p + 1);

  return (
    <div className="car-list-container">
      <h1 className="car-list-title">Car List</h1>
      {loading ? (
        <div>Loading...</div>
      ) : error ? (
        <div style={{ color: "red" }}>{error}</div>
      ) : (
        <>
          <div className="car-grid">
            {cars.length === 0 ? (
              <div className="car-list-empty">
                No cars found. Please check your API or add some cars.
              </div>
            ) : (
              cars.map((car, idx) => (
                <div key={car.id} className={`car-card delay-${idx + 1}`}>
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
                    <div className="car-card-badge">
                      {car.manufactureYear || "-"}
                    </div>
                    {car.price && (
                      <div className="car-card-price">
                        {car.price} {car.currency || ""}
                      </div>
                    )}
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
          <div className="car-pagination">
            <button onClick={handlePrev} disabled={page === 1}>
              Previous
            </button>
            <span>Page {page}</span>
            <button onClick={handleNext} disabled={cars.length < PAGE_SIZE}>
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CarList;
