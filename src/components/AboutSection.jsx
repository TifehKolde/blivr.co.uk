import { motion } from "framer-motion";
import aboutImg from "../assets/about.webp"; // Replace with your image
import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";


const listVariants = {
  hidden: { opacity: 0, x: -20 },
  show: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

export default function About() {
  return (
    <section className="relative bg-white py-20 overflow-hidden">
      {/* --- Background Pattern --- */}
      <div className="absolute inset-0 -z-20">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#AF3B01]/5 via-white to-[#04172A]/5"></div>

        {/* Dotted Pattern */}
        <div
          className="absolute top-0 left-0 w-full h-full opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(175,59,1,0.2) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        ></div>

        {/* Abstract Circles */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#AF3B01]/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#04172A]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="space-y-6"
        >
          <p className="text-[#AF3B01] font-semibold uppercase tracking-wide">
            Overview
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#04172A] leading-snug">
            Creativity, Innovation, and{" "}
            <span className="text-[#AF3B01]">Professionalism</span>
          </h2>

          <p className="text-gray-600 text-lg">
          Blivr Ltd is a dynamic multimedia and media communications startup based in Kettering, Northamptonshire, UK. 
          Founded on the principles of creativity, innovation, and professionalism, Blivr Ltd delivers comprehensive multimedia solutions 
          tailored to meet the diverse needs of businesses, organizations, and individuals.
          </p>

          <ul className="space-y-3 text-gray-700">
            {[
              "Strategic Branding Solutions",
              "High-Impact Visual Storytelling",
              "Tailored Growth Strategies",
            ].map((text, i) => (
              <motion.li
                key={i}
                custom={i}
                variants={listVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex items-center gap-3"
              >
                <CheckCircle className="text-[#AF3B01]" /> {text}
              </motion.li>
            ))}
          </ul>

          <Link to="/services">
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="px-8 py-3 rounded bg-[#AF3B01] text-white font-medium hover:bg-navy transition cursor-pointer"
    >
      Learn More
    </motion.button>
  </Link>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative flex justify-center"
        >
          {/* Glow Circle */}
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-80 h-80 md:w-[450px] md:h-[450px] bg-[#AF3B01]/20 rounded-full blur-3xl -z-10 top-10"
          ></motion.div>

          <img
            src={aboutImg}
            alt="About Blivr"
            className="relative z-10 w-full max-w-md rounded-2xl shadow-xl object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
