import React from 'react'
import carImage from '../assets/greencar.png'
import { motion } from "framer-motion";
import andre from '../assets/andre.jpg'
import antek from '../assets/antek.jpg'
import black from '../assets/black.jpg'
import hoyoun from '../assets/hoyoun.jpg'
import leon from '../assets/leon.jpg'
import patrik from '../assets/patrik.jpg'
import zuka from '../assets/zuka.jpg'
const Card = () => {
    const car = [
        {
            name: "Lamborghini Aventador",
            image: carImage,
            price: "$1,000/day",
            features: ["V12 Engine", "0-60 mph in 2.8 seconds", "Top Speed: 217 mph"]   
        },
        {
            name: "Ferrari 488 GTB",
            image: andre,
            price: "$900/day",
            features: ["V8 Engine", "0-60 mph in 3.0 seconds", "Top Speed: 205 mph"]
        },
        {
            name: "Porsche 911 Turbo S",
            image: antek,
            price: "$800/day",
            features: ["Flat-6 Engine", "0-60 mph in 2.7 seconds", "Top Speed: 205 mph"]

        },
        {
            name: "McLaren 720S",
            image: black,
            price: "$950/day",
            features: ["V8 Engine", "0-60 mph in 2.9 seconds", "Top Speed: 212 mph"]
        },
        {
            name: "Audi R8 V10 Plus",
            image: leon,
            price: "$850/day",
            features: ["V10 Engine", "0-60 mph in 3.2 seconds", "Top Speed: 205 mph"]   
            },
            {
            name: "Mercedes-AMG GT R",
            image: patrik,
            price: "$900/day",
            features: ["V8 Engine", "0-60 mph in 3.5 seconds", "Top Speed: 198 mph"]    

            },
            {
            name: "Lexus LC 500",
            image: hoyoun,
            price: "$700/day",
            features: ["V8 Engine", "0-60 mph in 4.4 seconds", "Top Speed: 168 mph"]

            },
            {
            name: "Jaguar F-Type R",
            image: zuka,
            price: "$750/day",
            features: ["V8 Engine", "0-60 mph in 3.5 seconds", "Top Speed: 186 mph"]    
            },
        
        
    ]  
    

 return (
  <>
    <div className='text-white py-16 bg-gradient-to-r from-black via-green-950 to-black rounded-3xl shadow-2xl shadow-green-500/20'>
      
      <h2 className='text-green-400 font-bold text-4xl text-center mb-12 tracking-wide'>
        Our Premium Fleet
      </h2>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-6'>

        {car.map((car, index) => (
          
          <motion.div
            key={index}
            whileHover={{ y: -15, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
            className='bg-black/40 backdrop-blur-lg border border-green-500/20 
                       rounded-2xl overflow-hidden 
                       shadow-lg shadow-green-500/10
                       hover:shadow-[0_0_40px_rgba(34,197,94,0.4)]
                       transition duration-300'
          >

            {/* Image */}
            <div className="overflow-hidden">
              <motion.img
                src={car.image}
                alt={car.name}
                className='w-full h-52 object-cover'
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.4 }}
              />
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className='text-green-400 font-bold text-xl mb-2'>
                {car.name}
              </h3>

              <p className='text-green-300 mb-3 font-semibold'>
                {car.price}
              </p>

              <ul className='text-gray-300 text-sm space-y-1 mb-5'>
                {car.features.map((feature, idx) => (
                  <li key={idx}>• {feature}</li>
                ))}
              </ul>

              <button className='w-full bg-green-500/90 hover:bg-green-400 
                                 text-black font-semibold py-2 rounded-lg 
                                 transition duration-300
                                 hover:shadow-[0_0_20px_rgba(34,197,94,0.7)]'>
                Book Now
              </button>
            </div>

          </motion.div>

        ))}

      </div>
    </div>
  </>
)
}

export default Card
