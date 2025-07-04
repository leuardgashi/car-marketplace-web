import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../../services/Api";
import "./CarList.css";

const PAGE_SIZE = 10;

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

  // Helper to get the image URL for a car
  const getCarImageUrl = (carId) => {
    const images = carImages.filter(img => Number(img.carId) === Number(carId));
    if (!images.length) return "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=400&q=80";
    const primary = images.find(img => img.isPrimary);
    return (primary ? primary.imageUrl : images[0].imageUrl) || "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=400&q=80";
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
              cars.map((car) => (
                <div key={car.id} className="car-card">
                  <div className="car-img-wrap">
                    <img
                      src={getCarImageUrl(car.id)}
                      alt={car.title}
                    />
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
                    <p>
                      {car.mileageKm ? `${car.mileageKm} km` : "Mileage N/A"}
                    </p>
                    <Link to={`/cars/${car.id}`} className="car-card-details-btn">
                      View Details
                    </Link>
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
