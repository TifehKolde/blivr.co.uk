import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import graphicDesignImg from "../assets/graphic.webp";
import videoProductionImg from "../assets/videopro.webp";
import documentaryImg from "../assets/production.webp";
import photographyImg from "../assets/photography.webp";
import digitalMarketingImg from "../assets/digital.webp";
import brandingImg from "../assets/brand.webp";
import CTA from "../components/CTA";
import { Helmet } from "react-helmet-async";
import Breadcrumb from "../components/Breadcrumbs/Breadcrumb.jsx"; // Import Breadcrumb
import aboutImg from "../assets/about.webp"; // For SEO image

const services = [
  {
    title: "Graphic Design",
    description:
      "Creating visually striking designs that capture brand identity and appeal to target audiences. Delivering a wide range of design solutions, including logos, brochures, posters, packaging, and digital assets.",
    image: graphicDesignImg,
  },
  {
    title: "Video Production",
    description:
      "Offering full-cycle video production services from conceptualization to post-production. Producing promotional videos, advertisements, explainer videos, and event coverage.",
    image: videoProductionImg,
  },
  {
    title: "Film Productions",
    description:
      "Crafting engaging and informative documentaries that tell stories with authenticity and impact. Working closely with clients to produce documentaries for social causes, corporate initiatives, and personal projects.",
    image: documentaryImg,
  },
  {
    title: "Photography",
    description:
      "Providing professional photography services, including corporate headshots, event coverage, product photography, and lifestyle shoots. Delivering images that reflect the essence of the moment and the story behind it.",
    image: photographyImg,
  },
  {
    title: "Digital Marketing",
    description:
      "Implementing targeted and results-driven digital marketing campaigns. Utilizing tools like Google Ads, SEO, social media marketing, and email campaigns to enhance brand visibility and engagement.",
    image: digitalMarketingImg,
  },
  {
    title: "Corporate Branding",
    description:
      "Helping businesses build and refine their brand identity through strategic branding solutions. Offering services such as brand strategy development, tone of voice creation, and cohesive brand asset design.",
    image: brandingImg,
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* ✅ SEO */}
      <Helmet>
        <title>Our Services | Blivr Ltd | Creative Multimedia Agency UK</title>
        <meta
          name="description"
          content="Explore Blivr Ltd’s multimedia services including design, video, photography, branding, and digital marketing. Tailored solutions for your brand."
        />
        <meta
          name="keywords"
          content="Blivr Ltd, multimedia agency, video production, branding, photography, digital marketing"
        />
        <meta property="og:title" content="Blivr Ltd Services | Creative Multimedia Agency UK" />
        <meta
          property="og:description"
          content="Discover Blivr Ltd’s range of multimedia solutions to elevate your brand through creativity, professionalism, and innovation."
        />
        <meta property="og:image" content={aboutImg} />
        <meta property="og:url" content="https://blivr.co.uk/services" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://blivr.co.uk/services" />
      </Helmet>

      <main className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#04172A] min-h-[45vh] flex flex-col items-center justify-center text-center">
          <div className="max-w-4xl mx-auto px-6 pt-10 space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-2"
            >
              Our Services
            </motion.h1>

            {/* Breadcrumb */}
            <div className="flex justify-center">
              <Breadcrumb
                items={[
                  { label: "Home", path: "/", color: "text-gray-300 text-base" },
                  { label: "Services", color: "text-white text-lg font-medium" },
                ]}
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-300 text-lg max-w-2xl mx-auto"
            >
              We offer a full suite of multimedia solutions tailored to your brand’s needs. 
              Explore our services and see how we can help you grow.
            </motion.p>
          </div>
        </section>

        {/* Service Sections */}
        <section className="max-w-7xl mx-auto px-6 py-24 space-y-24">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className={`flex flex-col md:flex-row items-center gap-12 ${
                idx % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className="md:w-1/2 relative">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full rounded-3xl shadow-2xl object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Text */}
              <div className="md:w-1/2 space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-[#04172A]">
                  {service.title}
                </h2>
                <p className="text-gray-700 leading-relaxed">{service.description}</p>
                <Link to="/contact">
  <button className="px-8 py-3 bg-[#AF3B01] text-white rounded hover:bg-navy transition cursor-pointer">
    Contact Us
  </button>
</Link>
              </div>
            </motion.div>
          ))}
        </section>

        <CTA />
      </main>
    </>
  );
}
