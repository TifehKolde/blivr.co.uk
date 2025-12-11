import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

// ✅ Import all images from assets/gallery using Vite
const galleryImages = Object.values(
  import.meta.glob("../../assets/Gallery/*.{jpg,jpeg,png,webp}", {
    eager: true,
    import: "default",
  })
);

export default function GallerySection() {
  return (
    <section className="w-full bg-[#f5f5f5] py-16">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-6 text-center mb-10">
        <h2 className="text-4xl md:text-5xl text-navy font-bold mb-4">Our Visual World</h2>
        <p className="text-gray-400 max-w-2xl text-navy mx-auto">
          Explore our finest moments captured in film and photography — a blend
          of creativity, light, and storytelling.
        </p>
      </div>

      {/* Gallery Slider */}
      <div className="relative max-w-7xl mx-auto px-4">
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          spaceBetween={20}
          slidesPerView={1.3}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3.5 },
          }}
          loop={true}
          className="pb-10"
        >
          {galleryImages.map((src, index) => (
            <SwiperSlide key={index}>
              <div className="overflow-hidden rounded-2xl shadow-lg group relative">
                <img
                  src={src}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition duration-300">
                  <p className="text-white font-semibold text-lg">
                    Creative Vision
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* CTA Section */}
      <div className="text-center mt-12">
        <div className="flex justify-center gap-4">
          <a
            href="/gallery"
            className="bg-primary text-white font-medium px-6 py-3 rounded hover:bg-navy  transition"
          >
            View Full Gallery
          </a>
          <a
            href="/contact"
            className="border border-white bg-navy text-white px-6 py-3 rounded hover:bg-primary hover:text-white transition"
          >
            Book a Photoshoot
          </a>
        </div>
      </div>
    </section>
  );
}
