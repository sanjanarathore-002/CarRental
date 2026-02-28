import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { name: "Home", path: "/home" },
    { name: "Cars", path: "/cars" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="bg-gradient-to-r from-black via-green-950 to-black rounded-4xl shadow-lg shadow-green-500/30">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <img
            src={logo}
            alt="Logo"
            className="h-20 w-25 object-contain cursor-pointer hover:scale-110 transition duration-300"
            onClick={() => navigate("/home")}
          />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-8 text-gray-200 font-medium">
          {menuItems.map((item) => (
            <li
              key={item.name}
              onClick={() => navigate(item.path)}
              className="relative group cursor-pointer"
            >
              <span className="hover:text-green-400 transition duration-300">
                {item.name}
              </span>
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-400 transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}

          {/* Login Button */}
          <li
            onClick={() => navigate("/login")}
            className="flex items-center space-x-2 
              bg-green-500 hover:bg-green-600 
              text-black px-5 py-2 rounded-lg 
              shadow-lg shadow-green-500/30 
              hover:shadow-green-400/50
              transition duration-300 cursor-pointer"
          >
            <FontAwesomeIcon icon={faUser} />
            <span>Login</span>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <div className="md:hidden text-green-400 text-xl cursor-pointer">
          <FontAwesomeIcon
            icon={isOpen ? faTimes : faBars}
            onClick={() => setIsOpen(!isOpen)}
          />
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black/90 backdrop-blur-lg border-t border-green-500/20 px-6 pb-4">
          <ul className="flex flex-col space-y-4 text-gray-200 font-medium mt-4">
            {menuItems.map((item) => (
              <li
                key={item.name}
                onClick={() => {
                  navigate(item.path);
                  setIsOpen(false);
                }}
                className="hover:text-green-400 transition duration-300 cursor-pointer"
              >
                {item.name}
              </li>
            ))}

            <li
              onClick={() => {
                navigate("/login");
                setIsOpen(false);
              }}
              className="flex items-center space-x-2 
                bg-green-500 text-black px-4 py-2 rounded-lg w-fit cursor-pointer"
            >
              <FontAwesomeIcon icon={faUser} />
              <span>Login</span>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;