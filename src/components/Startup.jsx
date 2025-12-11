import { motion } from "framer-motion";

const startupPoints = [
  {
    title: "Strategic Branding for Success",
    desc: "We’ve worked with emerging businesses to create strong brand identities that resonate with their target audiences. From designing logos to comprehensive branding packages.",
  },
  {
    title: "Effective Digital Marketing",
    desc: "Our digital marketing solutions have helped startups achieve visibility and growth via social media campaigns, SEO optimization, and Google Ads.",
  },
  {
    title: "Compelling Content Creation",
    desc: "We create high-quality multimedia content including promotional videos, photography, and engaging copy to help startups communicate their story effectively.",
  },
  {
    title: "Tailored Growth Strategies",
    desc: "By closely collaborating with startups, we provide insights and strategies to navigate market challenges, expand reach, and connect with audiences.",
  },
];

export default function StartupsSection() {
  return (
    <section className="relative bg-white py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-[#AF3B01] font-semibold uppercase tracking-wide">
            How We Empower Startups
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#04172A] mt-2">
            Supporting Startups to Thrive in Competitive Markets
          </h2>
          <p className="text-gray-600 mt-4">
            At Blivr Ltd, we take pride in being a trusted partner for startups,
            helping them craft tailored strategies that align with their vision and goals.
          </p>
        </motion.div>

        {/* Key Points */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {startupPoints.map((point, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              whileHover={{ y: -6, scale: 1.03, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
              className="p-6 rounded-2xl bg-white border border-gray-100 shadow-md hover:shadow-xl text-left transition cursor-pointer"
            >
              <h3 className="text-xl font-semibold text-[#04172A] mb-2">{point.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{point.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Case Study Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-16 p-8 rounded-2xl bg-[#AF3B01]/10 border border-[#AF3B01]/20 text-[#04172A]"
        >
          <h3 className="text-2xl font-bold mb-4">
            Case Study: Tech Startup in Hertfordshire
          </h3>
          <p className="text-gray-800">
            Through tailored branding, a professionally produced launch video,
            and a strategic digital marketing campaign, the startup saw a 45%
            increase in engagement within its first quarter, securing key
            partnerships and growing its customer base.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
