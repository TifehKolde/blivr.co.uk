import { motion } from "framer-motion";
import { Link } from "react-router-dom";


export default function CaseStudyHighlight() {
  return (
    <section className="relative bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col md:flex-row items-center justify-between p-8 rounded-2xl bg-[#AF3B01]/10 border border-[#AF3B01]/20"
        >
          {/* Left Content */}
          <div className="md:w-3/4 mb-6 md:mb-0">
            <h3 className="text-2xl md:text-3xl font-bold text-[#04172A] mb-4">
            Ready to Elevate Your Brand?
            </h3>
            <p className="text-gray-800 text-base md:text-lg">
            Let’s craft powerful visuals and strategies that help your business stand out.
            </p>
          </div>

          {/* Right Button */}
          <div className="md:w-1/4 flex justify-end">
          <Link to="/contact">
  <button className="px-6 py-3 rounded bg-[#AF3B01] text-white font-semibold hover:bg-navy transition cursor-pointer">
    Get Started
  </button>
</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
