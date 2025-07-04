import React, { useEffect, useState } from "react";
import "./Home.css";
import Logo from "../../assets/images/carLogo.png";

const featuredCars = [
  {
    img: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=600&q=80",
    title: "2021 Toyota Camry",
    price: "$22,500",
  },
  {
    img: "https://images.unsplash.com/photo-1511918984145-48de785d4c4e?auto=format&fit=crop&w=600&q=80",
    title: "2020 Honda Civic",
    price: "$19,900",
  },
  {
    img: "https://images.unsplash.com/photo-1461632830798-3adb3034e4c8?auto=format&fit=crop&w=600&q=80",
    title: "2019 BMW 3 Series",
    price: "$27,800",
  },
];

const Home = () => {
  const [animateHero, setAnimateHero] = useState(false);
  const [animateCars, setAnimateCars] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimateHero(true), 100);
    setTimeout(() => setAnimateCars(true), 600);
  }, []);

  return (
    <div className="home">
      <section className="hero modern-hero">
        <div className="hero-bg-overlay" />
        <div className="hero-content">
          <img
            src={Logo}
            alt="Car Marketplace Logo"
            className="hero-logo-glass"
          />
          <h1 className={animateHero ? "fade-in-modern" : ""}>
            Discover, Compare, <span className="highlight">Drive</span>
          </h1>
          <p className={animateHero ? "fade-in-modern delay-1" : ""}>
            The most dynamic car marketplace. Find your next ride from top
            dealers and private sellers.
          </p>
          <div
            className={`search-bar-glass ${
              animateHero ? "fade-in-modern delay-2" : ""
            }`}
          >
            <input
              type="text"
              placeholder="Search cars, brands, or models..."
            />
            <button>Search</button>
          </div>
        </div>
        <div className="scroll-indicator-modern">
          <span className="arrow-down-modern" />
        </div>
      </section>

      <section className="featured-cars modern-featured">
        <h2 className={animateCars ? "fade-in-up-modern" : ""}>
          Featured Cars
        </h2>
        <div className="car-grid-modern">
          {featuredCars.map((car, idx) => (
            <div
              className={`car-card-modern animated-card-modern ${
                animateCars ? "fade-in-up-modern delay-" + (idx + 1) : ""
              }`}
              key={car.title}
            >
              <div className="car-img-wrap">
                <img src={car.img} alt={car.title} />
              </div>
              <div className="car-info">
                <h3>{car.title}</h3>
                <p>{car.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
