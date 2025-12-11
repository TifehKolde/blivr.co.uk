import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Breadcrumb from "../../components/Breadcrumbs/Breadcrumb"; // import Breadcrumb

// Dynamically import all images from the gallery folder
const importedImages = import.meta.glob("../../assets/Gallery/*.{jpg,jpeg,png,webp}", { eager: true });

// Map the imported images into an array and auto-assign categories
const images = Object.entries(importedImages).map(([path, module]) => {
  const filename = path.split("/").pop(); 
  let category = "Studio";

  if (filename.toLowerCase().includes("film")) category = "Film";
  else if (filename.toLowerCase().includes("outdoor")) category = "Outdoor";
  else if (filename.toLowerCase().includes("studio")) category = "Studio";

  return {
    src: module.default,
    title: filename.replace(/\.(jpg|jpeg|png|webp)$/i, ""),
    category,
  };
});

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [category, setCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(9);

  const categories = ["All", "Film", "Studio", "Outdoor"];

  const filteredImages =
    category === "All"
      ? images
      : images.filter((img) => img.category === category);

  const visibleImages = filteredImages.slice(0, visibleCount);

  const handleLoadMore = () => setVisibleCount((prev) => prev + 6);

  const openModal = (index) => setSelectedIndex(index);
  const closeModal = () => setSelectedIndex(null);

  const prevImage = (e) => {
    e.stopPropagation();
    setSelectedIndex(
      selectedIndex === 0 ? filteredImages.length - 1 : selectedIndex - 1
    );
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setSelectedIndex(
      selectedIndex === filteredImages.length - 1 ? 0 : selectedIndex + 1
    );
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-navy py-20 px-6">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-4xl pt-16 md:text-5xl font-semibold text-white mb-4 tracking-tight">
            Our Visual Story
          </h2>

          {/* Breadcrumb */}
          <div className="flex justify-center mb-4">
            <Breadcrumb
              items={[
                { label: "Home", path: "/", color: "text-gray-300 text-base" },
                { label: "Gallery", color: "text-white text-lg font-medium" },
              ]}
            />
          </div>

          <p className="text-gray-400 max-w-2xl mx-auto">
            A glimpse into our world of film, photography, and creative storytelling.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12 px-6">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setCategory(cat);
                setVisibleCount(9);
              }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border
                ${
                  category === cat
                    ? "bg-black text-white border-black"
                    : "text-black border-gray-300 hover:bg-black hover:text-white"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Gallery */}
        <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
          <AnimatePresence>
            {visibleImages.map((img, i) => (
              <motion.div
                key={img.src}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative overflow-hidden rounded-2xl cursor-pointer group break-inside-avoid"
                onClick={() => openModal(i)}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full object-cover rounded-2xl transition-all duration-500 group-hover:scale-105 group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                <h3 className="absolute bottom-4 left-4 text-white text-lg font-medium opacity-0 group-hover:opacity-100 transition-all duration-500">
                  {img.title}
                </h3>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Load More Button */}
        {visibleCount < filteredImages.length && (
          <div className="text-center mt-12">
            <button
              onClick={handleLoadMore}
              className="px-6 py-3 text-sm font-medium border border-black text-black rounded-full hover:bg-black hover:text-white transition-all duration-300"
            >
              Load More
            </button>
          </div>
        )}
      </section>

      {/* Modal */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 backdrop-blur-sm px-4"
          onClick={closeModal}
        >
          <img
            src={filteredImages[selectedIndex].src}
            alt={filteredImages[selectedIndex].title}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
          />

          {/* Close */}
          <button
            onClick={closeModal}
            className="absolute top-8 right-8 text-white text-4xl font-light"
          >
            &times;
          </button>

          {/* Previous */}
          <button
            onClick={prevImage}
            className="absolute left-4 md:left-12 text-white text-4xl font-light"
          >
            &#10094;
          </button>

          {/* Next */}
          <button
            onClick={nextImage}
            className="absolute right-4 md:right-12 text-white text-4xl font-light"
          >
            &#10095;
          </button>
        </div>
      )}
    </div>
  );
}
