// src/components/BlogSection.jsx
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const tagStyles = [
  { bg: "bg-[#F0F9FF]", text: "text-[#026AA2]" },
  { bg: "bg-[#FDF2FA]", text: "text-[#C11574]" },
  { bg: "bg-[#FFF1F3]", text: "text-[#C01048]" },
  { bg: "bg-[#ECFDF3]", text: "text-[#027A48]" },
  { bg: "bg-pink-100", text: "text-pink-800" },
  { bg: "bg-red-100", text: "text-red-800" },
  { bg: "bg-indigo-100", text: "text-indigo-800" },
  { bg: "bg-orange-100", text: "text-orange-800" },
];

export default function BlogSection({ posts = [] }) {
  const getRandomStyle = () =>
    tagStyles[Math.floor(Math.random() * tagStyles.length)];

  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  if (sortedPosts.length === 0) return null;

  return (
    <section className="w-full py-20 bg-gray-50 overflow-hidden">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-6 text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
          Latest From Our Blog
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Stay updated with insights, tutorials, and creative stories.
        </p>
      </motion.div>

      {/* Swiper Slider */}
      <div className="max-w-6xl mx-auto px-6">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1.2 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {sortedPosts.map((post, index) => (
            <SwiperSlide key={post.id}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="overflow-hidden rounded-2xl shadow-lg bg-white hover:shadow-2xl transition"
              >
                <Link to={`/post/${post.slug}`}>
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    src={post.image}
                    alt={post.title}
                    className="w-full h-52 object-cover rounded-t-2xl"
                  />
                </Link>

                <div className="p-5 text-left">
                  <div className="flex items-center text-sm text-gray-500 mb-2 space-x-2">
                    <span>{post.admin}</span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                    <span>{post.date}</span>
                  </div>

                  <Link
                    to={`/post/${post.slug}`}
                    className="flex items-center justify-between group"
                  >
                    <h4 className="text-lg font-semibold text-gray-900 leading-tight group-hover:text-black transition">
                      {post.title}
                    </h4>
                    <ArrowUpRight
                      className="text-gray-700 ml-2 group-hover:text-black transition"
                      size={22}
                    />
                  </Link>

                  <p className="mt-2 text-gray-600 text-sm line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {post.tags?.slice(0, 2).map((tag) => {
                      const style = getRandomStyle();
                      return (
                        <span
                          key={tag}
                          className={`${style.bg} ${style.text} text-xs font-medium px-3 py-1 rounded-full`}
                        >
                          {tag}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        viewport={{ once: true }}
        className="text-center mt-14"
      >
        <Link
          to="/blog"
          className="inline-block bg-primary text-white px-8 py-3 rounded font-medium hover:bg-navy transition-all"
        >
          View All Articles
        </Link>
      </motion.div>
    </section>
  );
}
