import React, { useEffect, useState, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCar,
  faGaugeHigh,
  faStar,
  faStarHalfStroke,
  faCircleCheck,
  faUsers,
  faHeadset,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";

import { motion, useInView } from "framer-motion";
import { useNavigate } from "react-router-dom";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Images
import user1 from "../assets/user1.jpg";
import user2 from "../assets/user2.jpg";
import user3 from "../assets/user3.jpg";
import user4 from "../assets/user4.jpg";
import user5 from "../assets/user5.jpg";

const Experiences = () => {
  const navigate = useNavigate();

  /* ================= REVIEWS ================= */
  const reviews = [
    {
      name: "Michael Anderson",
      car: "Lamborghini Aventador",
      image: user1,
      rating: 5,
      text: "Driving the Aventador was a dream come true. The power and sound were unbelievable.",
    },
    {
      name: "Sophia Martinez",
      car: "Ferrari 488 GTB",
      image: user2,
      rating: 4.5,
      text: "Absolutely stunning performance. The Ferrari gave me a true luxury racing feel.",
    },
    {
      name: "Daniel Roberts",
      car: "Porsche 911 Turbo S",
      image: user3,
      rating: 5,
      text: "Smooth handling and insane speed. Porsche never disappoints.",
    },
    {
      name: "Emma Johnson",
      car: "McLaren 720S",
      image: user4,
      rating: 4,
      text: "The McLaren was breathtaking. Felt like driving a spaceship.",
    },
    {
      name: "James Walker",
      car: "Audi R8 V10",
      image: user5,
      rating: 5,
      text: "Elegant, powerful, and comfortable. Perfect weekend experience.",
    },
  ];

  /* ================= STAR RENDER ================= */
  const renderStars = (rating) => {
    const stars = [];
    const full = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    for (let i = 0; i < full; i++) {
      stars.push(<FontAwesomeIcon key={`full-${i}`} icon={faStar} />);
    }

    if (hasHalf) {
      stars.push(<FontAwesomeIcon key="half" icon={faStarHalfStroke} />);
    }

    const remaining = 5 - Math.ceil(rating);
    for (let i = 0; i < remaining; i++) {
      stars.push(
        <FontAwesomeIcon
          key={`empty-${i}`}
          icon={faStar}
          className="text-gray-600"
        />
      );
    }

    return stars;
  };

  /* ================= STATS ================= */
  const statsData = [
    { number: 10000, suffix: "+", text: "Happy Customers", icon: faUsers },
    { number: 250, suffix: "+", text: "Luxury Vehicles", icon: faCar },
    { number: 24, suffix: "/7", text: "Support Available", icon: faHeadset },
    { number: 50, suffix: "+", text: "Locations", icon: faLocationDot },
  ];

  const [counts, setCounts] = useState(statsData.map(() => 0));

  const statsRef = useRef(null);
  const isInView = useInView(statsRef, { once: true });

  useEffect(() => {
    if (!isInView) return;

    const interval = setInterval(() => {
      setCounts((prev) =>
        prev.map((count, i) => {
          const target = statsData[i].number;
          const increment = Math.ceil(target / 40);
          return count < target
            ? Math.min(count + increment, target)
            : target;
        })
      );
    }, 40);

    return () => clearInterval(interval);
  }, [isInView]);

  /* ================= ANIMATION VARIANTS ================= */
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="text-white py-24 bg-gradient-to-r from-black via-green-950 to-black rounded-3xl shadow-2xl shadow-green-500/20 overflow-hidden">

      {/* ================= HEADER ================= */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-green-400 flex justify-center items-center gap-2 mb-3">
          <FontAwesomeIcon icon={faCar} />
          Customer Experiences
        </p>

        <h2 className="text-4xl md:text-5xl font-bold">
          Premium Drive Experiences
        </h2>

        <div className="flex items-center justify-center mt-6">
          <div className="h-[3px] w-24 bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
          <FontAwesomeIcon icon={faGaugeHigh} className="text-green-400 mx-4" />
          <div className="h-[3px] w-24 bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
        </div>
      </motion.div>

      {/* ================= REVIEWS SLIDER ================= */}
      <div className="px-6 mb-24">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {reviews.map((review, index) => (
            <SwiperSlide key={index}>
              <motion.div
                whileHover={{ y: -8, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="relative bg-black/40 backdrop-blur-lg border border-green-500/20 
                           rounded-2xl p-6 shadow-lg 
                           hover:shadow-[0_0_60px_rgba(34,197,94,0.5)] 
                           transition duration-300"
              >
                <div className="absolute top-4 right-4 text-green-400 text-sm flex items-center gap-1">
                  <FontAwesomeIcon icon={faCircleCheck} />
                  Verified
                </div>

                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-green-500"
                  />
                  <div>
                    <h4 className="font-semibold text-lg">
                      {review.name}
                    </h4>
                    <p className="text-green-400 text-sm">
                      {review.car}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-yellow-400 mb-3">
                  {renderStars(review.rating)}
                  <span className="text-gray-400 text-sm ml-2">
                    ({review.rating})
                  </span>
                </div>

                <p className="text-gray-300 text-sm italic leading-relaxed">
                  "{review.text}"
                </p>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* ================= STATS ================= */}
      <div ref={statsRef} className="py-20 bg-black text-white">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6 max-w-6xl mx-auto">
          {statsData.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -6, scale: 1.05 }}
              className="bg-black/40 backdrop-blur-md border border-green-500/20 
                         rounded-2xl p-8 text-center 
                         shadow-lg hover:shadow-[0_0_50px_rgba(34,197,94,0.5)]
                         transition duration-300"
            >
              <FontAwesomeIcon
                icon={item.icon}
                className="text-green-400 text-3xl mb-4"
              />

              <h2 className="text-3xl font-bold text-green-400">
                {counts[index]}
                {item.suffix}
              </h2>

              <p className="text-gray-400 mt-2">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ================= CTA ================= */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center px-6 mt-20"
      >
        <h2 className="text-3xl font-bold text-green-400">
          Ready for Your Premium Experience?
        </h2>

        <p className="text-gray-300 mt-6 max-w-2xl mx-auto">
          Join thousands of satisfied customers who have experienced our premium fleet and exceptional service.
        </p>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/cars")}
          className="mt-10 px-10 py-4 rounded-xl font-semibold
                     bg-gradient-to-r from-green-500 to-emerald-400
                     text-black shadow-lg
                     hover:shadow-[0_0_60px_rgba(34,197,94,0.8)]
                     transition duration-300"
        >
          Book Your Luxury Ride
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Experiences;