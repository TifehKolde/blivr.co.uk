import { motion } from "framer-motion";
import { Zap, Settings, Users, Award, Heart } from "lucide-react";

const reasons = [
  {
    icon: <Zap className="w-10 h-10 text-[#AF3B01]" />,
    title: "Innovative Solutions",
    desc: "We stay ahead of industry trends to offer cutting-edge creative strategies.",
  },
  {
    icon: <Settings className="w-10 h-10 text-[#AF3B01]" />,
    title: "Tailored Approach",
    desc: "Every project is unique, and we customize our services to align with the client’s goals and target audience.",
  },
  {
    icon: <Users className="w-10 h-10 text-[#AF3B01]" />,
    title: "Expert Team",
    desc: "Our team comprises experienced professionals with a passion for storytelling, visual excellence, and marketing expertise.",
  },
  {
    icon: <Award className="w-10 h-10 text-[#AF3B01]" />,
    title: "High-Quality Deliverables",
    desc: "We are committed to delivering projects that exceed expectations and resonate with audiences.",
  },
  {
    icon: <Heart className="w-10 h-10 text-[#AF3B01]" />,
    title: "Client-Centric Philosophy",
    desc: "We prioritize our clients’ vision, ensuring seamless collaboration and satisfaction at every stage of the project.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative bg-[#FBFBFBFF] py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[#AF3B01] font-semibold uppercase tracking-wide">
            Why Choose Blivr Ltd?
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#04172A] mt-2">
            What Sets Us Apart
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Our commitment to innovation, quality, and client satisfaction ensures your brand stands out.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              whileHover={{ y: -6, scale: 1.03, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
              className="p-6 rounded-2xl bg-white border border-gray-100 shadow-md hover:shadow-xl text-left transition cursor-pointer"
            >
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#AF3B01]/10 mb-4">
                {reason.icon}
              </div>
              <h3 className="text-xl font-semibold text-[#04172A] mb-2">{reason.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
