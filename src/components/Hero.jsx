import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import heroImg1 from "../assets/HeroImg/hero1.webp";
import heroImg2 from "../assets/HeroImg/hero2.webp";
import heroImg3 from "../assets/HeroImg/hero3.webp";
import heroImg4 from "../assets/HeroImg/hero4.webp";
import heroImg5 from "../assets/HeroImg/herobg.webp";

const images = [heroImg1, heroImg2, heroImg3, heroImg4, heroImg5]; // Add more images if needed

const container = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { staggerChildren: 0.2, duration: 0.8, ease: "easeOut" } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  // Cycle through images every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative bg-[#04172A] pt-28 pb-28 md:pt-36 md:pb-36 overflow-hidden">
      {/* Background Images with fade */}
      <AnimatePresence>
        <motion.div
          key={currentImage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${images[currentImage]})` }}
        ></motion.div>
      </AnimatePresence>

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#04172A] via-[#04172A]/90 to-[#04172A]/60 z-10"></div>

      {/* Glow Accent */}
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-24 -right-24 w-[500px] h-[500px] bg-[#AF3B01]/30 rounded-full blur-[120px] z-10"
      ></motion.div>

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center z-20">
        {/* Left Content */}
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-4 text-white max-w-3xl mx-auto md:mx-0">
          <motion.p variants={item} className="text-white font-semibold uppercase tracking-wide text-sm md:text-base">
            Creative Multimedia Solutions
          </motion.p>

          <motion.h1 variants={item} className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-snug">
            Empowering Brands with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#AF3B01] via-white to-[#AF3B01] animate-gradient bg-[length:200%_200%]">
              Innovation
            </span>
          </motion.h1>

          <motion.p variants={item} className="text-gray-300 text-base md:text-lg lg:text-xl mb-6">
            At Blivr Ltd, we craft compelling visuals and strategies that
            inspire, engage, and drive real results for businesses and
            individuals.
          </motion.p>

          <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 sm:gap-6">
          <Link to="/contact">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="px-6 py-3 rounded bg-[#AF3B01] text-white font-medium hover:bg-[#8c3000] transition w-full sm:w-auto text-center cursor-pointer"
      >
        Get Started
      </motion.button>
    </Link>
            <Link to="/gallery">
    <motion.button
      whileHover={{ scale: 1.05, backgroundColor: "#fff", color: "#04172A" }}
      whileTap={{ scale: 0.95 }}
      className="px-6 py-3 rounded border border-white text-white hover:bg-white font-medium transition w-full sm:w-auto text-center cursor-pointer"
    >
      See Our Work
    </motion.button>
  </Link>
          </motion.div>
        </motion.div>

        {/* Right Side Accent Image for Desktop */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="hidden md:block relative"
        >
         
        </motion.div>
      </div>
    </section>
  );
}
