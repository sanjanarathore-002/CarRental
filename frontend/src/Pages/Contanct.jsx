import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { motion } from "framer-motion";
import { 
  faLocationDot, 
  faEnvelope, 
  faClock, 
  faCalendar 
} from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';

const Contact = () => {

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-green-950 text-white px-6">
      <Navbar />

      {/* Header */}
      <motion.div 
        className="text-center py-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl font-bold text-green-400 mb-4 flex items-center justify-center gap-2">
          <FontAwesomeIcon icon={faLocationDot} /> Contact Our Team
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Have questions about our premium fleet? Our team is ready to assist with your car rental needs.
        </p>
      </motion.div>

      {/* Contact Info */}
      <motion.div 
        className="max-w-5xl mx-auto mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2 
          className="text-3xl mb-6 flex items-center gap-2 justify-center"
          variants={fadeInUp}
        >
          <FontAwesomeIcon icon={faLinkedinIn} className="text-[#0072C6]" /> Our Information
        </motion.h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { icon: faWhatsapp, title: "WhatsApp", color: "#25D366", info: "+91 11111 22222" },
            { icon: faEnvelope, title: "Email", color: "#0072C6", info: "sanjanarathore.techie@gmail.com" },
            { icon: faClock, title: "Hours", color: "#FFA500", info: "Mon-Sat: 8AM-8PM\nSun: 10AM-6PM" },
            { icon: faCalendar, title: "Special Offer!", color: "#4CAF50", info: "Book for 3+ days and get 10% discount" }
          ].map((item, index) => (
            <motion.div
              key={index}
              className="space-y-2 bg-gray-800 p-6 rounded-lg hover:scale-105 transition-transform"
              variants={fadeInUp}
              transition={{ delay: 0.1 * index }}
            >
              <FontAwesomeIcon icon={item.icon} size="2x" color={item.color} />
              <p className="mt-2 font-semibold">{item.title}</p>
              <p className="whitespace-pre-line text-gray-300">{item.info}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Contact Form */}
      <motion.div 
        className="max-w-3xl mx-auto mb-16"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl font-bold mb-4 text-center">Send Your Inquiry</h2>
        <p className="text-gray-400 mb-6 text-center">Fill out the form and we'll get back to you promptly.</p>

        <form className="flex flex-col gap-4">
          <label htmlFor="fullName">
            Full Name
            <input id="fullName" type="text" name="fullName" placeholder="Full Name" className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:border-green-400 focus:outline-none" />
          </label>
          <label htmlFor="email">
            Email Address
            <input id="email" type="email" name="email" placeholder="Email Address" className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:border-green-400 focus:outline-none" />
          </label>
          <label htmlFor="phone">
            Phone Number
            <input id="phone" type="tel" name="phone" placeholder="Phone Number" className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:border-green-400 focus:outline-none" />
          </label>
          <label htmlFor="carType">
            Select Car Type
            <select id="carType" name="carType" className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:border-green-400 focus:outline-none">
              <option value="">Select Car Type</option>
              <option value="sedan">Sedan</option>
              <option value="suv">SUV</option>
              <option value="luxury">Luxury</option>
              <option value="van">Van</option>
            </select>
          </label>
          <label htmlFor="message">
            Message
            <textarea id="message" name="message" placeholder="Tell us about your rental needs..." className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:border-green-400 focus:outline-none"></textarea>
          </label>

          <button type="submit" className="flex items-center justify-center gap-2 bg-green-400 text-black font-semibold p-3 rounded hover:bg-green-500 transition">
            Send Message <FontAwesomeIcon icon={faWhatsapp} />
          </button>
        </form>
      </motion.div>

      <Footer />
    </div>
  );
};

export default Contact;