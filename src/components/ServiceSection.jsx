import { motion } from "framer-motion";
import {
  PenTool,
  Video,
  Film,
  Camera,
  Globe,
  Layers,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom"; // 👈 Add navigation

const services = [
  {
    id: "graphic-design",
    icon: <PenTool className="w-10 h-10 text-[#AF3B01]" />,
    title: "Graphic Design",
    desc: "Creating visually striking designs that capture brand identity and appeal to target audiences. From logos and brochures to posters, packaging, and digital assets.",
  },
  {
    id: "video-production",
    icon: <Video className="w-10 h-10 text-[#AF3B01]" />,
    title: "Video Production",
    desc: "Offering full-cycle video production services from concept to post-production, including promotional videos, ads, explainers, and event coverage.",
  },
  {
    id: "Film Productions",
    icon: <Film className="w-10 h-10 text-[#AF3B01]" />,
    title: "Film-productions",
    desc: "Crafting engaging and informative documentaries that tell stories with authenticity and impact for social causes, corporate initiatives, and personal projects.",
  },
  {
    id: "photography",
    icon: <Camera className="w-10 h-10 text-[#AF3B01]" />,
    title: "Photography",
    desc: "Professional photography services from corporate headshots to product and lifestyle shoots. Capturing images that reflect the story behind the moment.",
  },
  {
    id: "digital-marketing",
    icon: <Globe className="w-10 h-10 text-[#AF3B01]" />,
    title: "Digital Marketing",
    desc: "Implementing targeted campaigns using Google Ads, SEO, social media, and email to boost brand visibility and engagement.",
  },
  {
    id: "corporate-branding",
    icon: <Layers className="w-10 h-10 text-[#AF3B01]" />,
    title: "Corporate Branding",
    desc: "Helping businesses build and refine identity with brand strategy, tone of voice creation, and cohesive brand asset design.",
  },
];

export default function Services() {
  return (
    <section className="relative bg-[#04172A] py-20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#AF3B01]/10 rounded-full blur-[140px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[#AF3B01] font-semibold uppercase tracking-wide">
            Our Services
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-2">
            Delivering <span className="text-[#AF3B01]">Excellence</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            We provide end-to-end multimedia solutions designed to empower your
            brand and drive meaningful growth.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-md hover:shadow-xl text-left group transition cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#AF3B01]/10 mb-6 group-hover:bg-[#AF3B01]/20 transition">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-white group-hover:text-[#AF3B01] transition">
                  {service.title}
                </h3>
                <p className="text-gray-400 mt-3 text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>

              {/* Learn More Button */}
              <Link
                to={`/services`} // 👈 Dynamic link
                className="mt-6 inline-flex items-center gap-2 text-[#AF3B01] font-medium group-hover:gap-3 transition-all"
              >
                Learn More
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
