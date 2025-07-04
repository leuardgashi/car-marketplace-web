import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../../services/Api";
import "./CarDetails.css";

const CarDetails = () => {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCar = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get(`/CarListing/${id}`);
        setCar(res.data);
      } catch (err) {
        setError("Failed to load car details.");
      } finally {
        setLoading(false);
      }
    };
    fetchCar();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;
  if (!car) return <div>Car not found.</div>;

  return (
    <div className="car-details-container">
      <Link to="/cars" className="car-details-back">&larr; Back to Car List</Link>
      <h1 className="car-details-title">{car.title}</h1>
      <img
        src={
          car.img ||
          "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=600&q=80"
        }
        alt={car.title}
        className="car-details-img"
      />
      <h2 className="car-details-price">
        {car.price ? `${car.price} ${car.currency || ""}` : "Price on request"}
      </h2>
      <p className="car-details-description">{car.description}</p>
      <ul className="car-details-info">
        <li><b>Mileage:</b> {car.mileageKm ?? "-"} km</li>
        <li><b>First Registration:</b> {car.firstRegistrationDate ? new Date(car.firstRegistrationDate).toLocaleDateString() : "-"}</li>
        <li><b>Power:</b> {car.powerHp ?? "-"} HP</li>
        <li><b>Engine Size:</b> {car.engineSize ?? "-"} L</li>
        <li><b>Color:</b> {car.color ?? "-"}</li>
        <li><b>Doors:</b> {car.doors ?? "-"}</li>
        <li><b>Seats:</b> {car.seats ?? "-"}</li>
        <li><b>VIN:</b> {car.vin ?? "-"}</li>
        <li><b>Year:</b> {car.manufactureYear ?? "-"}</li>
        <li><b>Status ID:</b> {car.carStatusId ?? "-"}</li>
        <li><b>Active:</b> {car.isActive ? "Yes" : "No"}</li>
        <li><b>Created At:</b> {car.createdAt ? new Date(car.createdAt).toLocaleString() : "-"}</li>
        <li><b>Updated At:</b> {car.updatedAt ? new Date(car.updatedAt).toLocaleString() : "-"}</li>
      </ul>
    </div>
  );
};

export default CarDetails;
