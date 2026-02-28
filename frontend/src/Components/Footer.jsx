import React from "react";
import Logo from "../assets/Logo.png";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faLinkedinIn,
  faYoutube,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  return (
    <footer className="relative bg-black text-white pt-28 pb-12 px-6 overflow-hidden">

      {/* 🔥 Animated Gradient Border Glow */}
      <div className="absolute inset-0 rounded-3xl p-[2px] bg-gradient-to-r from-green-500 via-emerald-400 to-green-500 animate-spin-slow blur-xl opacity-20"></div>

      {/* 🌌 Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-2 h-2 bg-green-400 rounded-full top-10 left-20 animate-pulse"></div>
        <div className="absolute w-1 h-1 bg-emerald-300 rounded-full top-40 right-32 animate-ping"></div>
        <div className="absolute w-2 h-2 bg-green-500 rounded-full bottom-20 left-1/3 animate-pulse"></div>
      </div>

      {/* GLASS CONTAINER */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative max-w-7xl mx-auto
                   bg-white/5 backdrop-blur-2xl
                   border border-green-500/20
                   rounded-3xl p-14 shadow-[0_0_120px_rgba(34,197,94,0.15)]"
      >
        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">

          {/* LOGO SECTION */}
          <div className="lg:col-span-2">
            <motion.img
              whileHover={{ scale: 1.1, rotate: 3 }}
              src={Logo}
              alt="Logo"
              className="h-24 w-24 object-contain"
            />

            <p className="text-gray-400 mt-6 leading-relaxed">
              Experience unmatched luxury and performance. We bring you the
              finest vehicles with elite service and unforgettable journeys.
            </p>

            {/* 3D SOCIAL ICONS */}
            <div className="flex gap-6 mt-10">
              {[faFacebookF, faInstagram, faLinkedinIn, faYoutube, faTwitter].map(
                (icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{
                      rotateX: 15,
                      rotateY: -15,
                      scale: 1.2,
                    }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="w-14 h-14 flex items-center justify-center
                               rounded-xl bg-black/40 border border-green-500/30
                               text-green-400 shadow-lg
                               hover:bg-green-500 hover:text-black
                               transition duration-300"
                  >
                    <FontAwesomeIcon icon={icon} size="lg" />
                  </motion.a>
                )
              )}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-xl font-semibold text-green-400 mb-6">
              Quick Links
            </h3>
            <ul className="space-y-4 text-gray-400">
              {["Home", "Cars", "Contact Us"].map((item, i) => (
                <li
                  key={i}
                  className="hover:text-green-400 cursor-pointer transition duration-300 hover:translate-x-3"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-xl font-semibold text-green-400 mb-6">
              Contact
            </h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li>123 Drive Avenue, Auto City, CA 90213</li>
              <li>+91 666666666</li>
              <li>sanjanarathore.techie@gmail.com</li>
            </ul>
          </div>

          {/* HOURS */}
          <div>
            <h3 className="text-xl font-semibold text-green-400 mb-6">
              Business Hours
            </h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li>Mon–Fri: 8AM – 8PM</li>
              <li>Saturday: 9AM – 6PM</li>
              <li>Sunday: 10AM – 4PM</li>
            </ul>
          </div>
        </div>

        {/* NEWSLETTER */}
        <div className="mt-24 text-center">
          <h3 className="text-3xl font-semibold text-green-400">
            Join Our Elite Club
          </h3>
          <p className="text-gray-400 mt-4">
            Unlock exclusive deals & luxury updates.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6 mt-10">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-8 py-4 rounded-2xl bg-black/50 border border-green-500/30
                         focus:outline-none focus:border-green-500
                         text-white w-full sm:w-[420px]"
            />

            <motion.button
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 rounded-2xl font-bold
                         bg-gradient-to-r from-green-500 to-emerald-400
                         text-black shadow-lg
                         hover:shadow-[0_0_80px_rgba(34,197,94,0.8)]
                         transition duration-300"
            >
              Subscribe
            </motion.button>
          </div>
        </div>

        {/* DIVIDER WAVE */}
        <div className="mt-20 border-t border-green-500/20 pt-8 text-center text-gray-500 text-sm">
          <p>© 2026 BlackGreenCar. All Rights Reserved.</p>
          <p className="mt-3">
            Designed by{" "} 💚
            <a
              href="https://github.com/sanjanarathore-002"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 hover:underline"
            >
              Sanjana Rathore
            </a>
          </p>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;