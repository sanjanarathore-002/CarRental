import React, { useRef } from "react";
import Navbar from "../Components/Navbar";
import carImage from "../assets/greencar.png";
import { useNavigate } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBolt, faAngleDown } from "@fortawesome/free-solid-svg-icons";
import Card from "../Components/Card";
import Experiences from "../Components/Experiences";
import Footer from "../Components/Footer";

const Home = () => {
  const navigate = useNavigate();
  const ref = useRef(null);

  /* ================= SCROLL PROGRESS BAR ================= */
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  /* ================= PARALLAX ================= */
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <div className="bg-black text-white overflow-hidden">

      {/* 🔥 Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-green-500 origin-left z-50"
      />

      {/* ================= HERO ================= */}
      <section ref={ref} className="relative min-h-screen flex flex-col">

        {/* Parallax Background */}
        <motion.div
          style={{ y }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${carImage})` }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/95 via-black/85 to-black"></div>

        {/* Floating Glow Orbs */}
        <div className="absolute top-40 left-20 w-72 h-72 bg-green-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl animate-pulse"></div>

        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />

          {/* Hero Content */}
          <div className="flex flex-col items-center justify-center flex-1 text-center px-6">

            <motion.div
              initial={{ opacity: 0, y: 120 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
            >
              <p className="text-green-400 tracking-[6px] uppercase mb-6 text-sm">
                <FontAwesomeIcon icon={faBolt} /> Elite Performance
              </p>

              <h1 className="text-6xl md:text-8xl font-extrabold leading-tight mb-8">
                Experience
                <br />
                <span className="bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
                  Pure Luxury
                </span>
              </h1>

              <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
                Drive the world's most iconic supercars with unmatched
                elegance, power, and sophistication.
              </p>

              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/cars")}
                className="
                  px-12 py-5 rounded-2xl font-bold text-lg
                  bg-gradient-to-r from-green-500 to-emerald-400
                  text-black shadow-lg
                  hover:shadow-[0_0_80px_rgba(34,197,94,0.9)]
                  transition duration-300
                "
              >
                Explore Collection
              </motion.button>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-green-400 text-2xl animate-bounce"
          >
            <FontAwesomeIcon icon={faAngleDown} />
          </motion.div>
        </div>
      </section>

      {/* ================= INFO ================= */}
      <section className="py-32 text-center px-6 bg-black">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-green-400 uppercase tracking-widest">
            Premium Fleet Selection
          </p>

          <h2 className="text-5xl font-bold mt-6 mb-6">
            Luxury Cars Collection
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Discover vehicles engineered for performance, innovation,
            and unparalleled comfort.
          </p>
        </motion.div>
      </section>

      {/* ================= CARDS ================= */}
      <section className="py-24 bg-gradient-to-b from-black to-green-950">
        <Card />
      </section>

      {/* ================= EXPERIENCES ================= */}
      <section className="py-32 bg-black">
        <Experiences />
      </section>

      {/* ================= FOOTER ================= */}
      <Footer />
    </div>
  );
};

export default Home;