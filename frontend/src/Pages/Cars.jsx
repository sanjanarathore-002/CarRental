import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  faGaugeHigh,
  faGasPump,
  faCrown,
  faUsers,
  faHeart,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

// Import all car images
import andre from "../assets/andre.jpg";
import antek from "../assets/antek.jpg";
import black from "../assets/black.jpg";
import hoyoun from "../assets/hoyoun.jpg";
import leon from "../assets/leon.jpg";
import patrik from "../assets/patrik.jpg";
import zuka from "../assets/zuka.jpg";
import alen from "../assets/alen.jpg";
import dhiva from "../assets/dhiva.jpg";
import eduardo from "../assets/eduardo.jpg";
import erik from "../assets/erik.jpg";
import florian from "../assets/florian.jpg";
import greencar from "../assets/greencar.png";
import hyundai from "../assets/hyundai.jpg";
import ildar from "../assets/ildar.jpg";
import izayah from "../assets/izayah.jpg";
import josh from "../assets/josh.jpg";
import lance from "../assets/lance.jpg";
import mateusz from "../assets/mateusz.jpg";
import meik from "../assets/meik.jpg";
import olav from "../assets/olav.jpg";
import raphael from "../assets/raphael.jpg";
import rr from "../assets/rr.jpg";

const Cars = () => {
  const carImages = [
    andre, antek, black, hoyoun, leon, patrik, zuka,
    alen, dhiva, eduardo, erik, florian, greencar,
    hyundai, ildar, izayah, josh, lance, mateusz,
    meik, olav, raphael, rr
  ];

  const carNames = [
    "Tesla Model S", "BMW M4", "Audi R8", "Mercedes AMG",
    "Porsche 911", "Lamborghini Huracan", "Ferrari F8",
    "Rolls Royce Ghost", "Hyundai i20", "Toyota Supra"
  ];

  const fuelTypes = ["Petrol", "Diesel", "Electric", "Hybrid"];

  const [search, setSearch] = useState("");
  const [fuelFilter, setFuelFilter] = useState("All");
  const [sort, setSort] = useState("default");
  const [favorites, setFavorites] = useState([]);

  // Generate cars once
  const cars = useMemo(() =>
    Array.from({ length: 100 }, (_, index) => ({
      id: index + 1,
      // eslint-disable-next-line react-hooks/purity
      img: carImages[Math.floor(Math.random() * carImages.length)],
      // eslint-disable-next-line react-hooks/purity
      name: carNames[Math.floor(Math.random() * carNames.length)],
      // eslint-disable-next-line react-hooks/purity
      price: Math.floor(Math.random() * 900 + 100),
      // eslint-disable-next-line react-hooks/purity
      seats: Math.floor(Math.random() * 3) + 4,
      // eslint-disable-next-line react-hooks/purity
      fuel: fuelTypes[Math.floor(Math.random() * fuelTypes.length)],
      // eslint-disable-next-line react-hooks/purity
      speed: `${Math.floor(Math.random() * 120 + 180)} km/h`,
      // eslint-disable-next-line react-hooks/purity
      premium: Math.random() > 0.7
    })),
  []);

  // Filter & sort cars
  const filteredCars = useMemo(() => {
    let filtered = [...cars];

    if (search) {
      filtered = filtered.filter(car =>
        car.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (fuelFilter !== "All") {
      filtered = filtered.filter(car => car.fuel === fuelFilter);
    }

    if (sort === "low") filtered.sort((a, b) => a.price - b.price);
    if (sort === "high") filtered.sort((a, b) => b.price - a.price);

    return filtered;
  }, [search, fuelFilter, sort, cars]);

  const toggleFavorite = (id) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-green-950 text-white px-6">
      <Navbar />

      {/* Header */}
      <div className="text-center py-16">
        <h1 className="text-4xl font-bold text-green-400 mb-4">Premium Car Collection</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Discover our exclusive fleet of luxury vehicles. Each car is meticulously maintained and ready for your journey.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 justify-between mb-10">
        <input
          type="text"
          placeholder="Search car..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 bg-black/40 border border-green-500/30 rounded-lg focus:outline-none focus:border-green-400"
        />

        <select
          value={fuelFilter}
          onChange={(e) => setFuelFilter(e.target.value)}
          className="px-4 py-2 bg-black/40 border border-green-500/30 rounded-lg"
        >
          <option value="All">All Fuel</option>
          {fuelTypes.map(f => (
            <option key={f}>{f}</option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="px-4 py-2 bg-black/40 border border-green-500/30 rounded-lg"
        >
          <option value="default">Sort By</option>
          <option value="low">Price: Low → High</option>
          <option value="high">Price: High → Low</option>
        </select>
      </div>

      {/* Cars Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredCars.map((car) => (
          <motion.div
            key={car.id}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="relative bg-black/40 backdrop-blur-lg border border-green-500/20 rounded-xl overflow-hidden shadow-lg shadow-green-500/10 hover:shadow-green-500/30 transition duration-300"
          >
            <img src={car.img} alt={car.name} className="w-full h-48 object-cover" />

            {/* Favorite */}
            <button
              onClick={() => toggleFavorite(car.id)}
              className="absolute top-3 right-3 text-xl"
            >
              <FontAwesomeIcon
                icon={faHeart}
                className={favorites.includes(car.id) ? "text-red-500" : "text-gray-400"}
              />
            </button>

            <div className="p-4 space-y-2">
              <h3 className="text-lg font-semibold text-green-400">{car.name}</h3>
              <p className="text-gray-300">${car.price}/day</p>

              <div className="text-sm text-gray-400 space-y-1">
                <p><FontAwesomeIcon icon={faUsers} className="mr-2 text-green-400" />{car.seats} Seats</p>
                <p><FontAwesomeIcon icon={faGasPump} className="mr-2 text-green-400" />{car.fuel}</p>
                <p><FontAwesomeIcon icon={faGaugeHigh} className="mr-2 text-green-400" />{car.speed}</p>
              </div>

              {car.premium && (
                <div className="inline-flex items-center gap-2 bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-xs mt-2">
                  <FontAwesomeIcon icon={faCrown} /> Premium
                </div>
              )}

              <button className="w-full mt-4 bg-green-500 hover:bg-green-600 text-black font-semibold py-2 rounded-lg transition duration-300">
                Book Now
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default Cars;