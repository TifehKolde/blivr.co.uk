import { motion } from "framer-motion";
import aboutImg from "../assets/about.webp"; // Replace with your image
import WhyChooseUs from "../components/Whychoose";
import CTA from "../components/CTA";
import { Helmet } from "react-helmet-async";
import Breadcrumb from "../components/Breadcrumbs/Breadcrumb.jsx"; // ✅ import

export default function AboutPage() {
  return (
    <>
      {/* ✅ SEO */}
      <Helmet>
        <title>About Blivr Ltd | Creative Multimedia & Media Communications Agency UK</title>
        <meta
          name="description"
          content="Learn about Blivr Ltd — a dynamic multimedia and communications agency in Kettering, UK. We specialize in design, video, photography, branding, and digital storytelling."
        />
        <meta
          name="keywords"
          content="Blivr Ltd, multimedia agency, UK media company, video production, branding, photography, digital marketing"
        />
        <meta property="og:title" content="About Blivr Ltd | Creative Multimedia Agency UK" />
        <meta
          property="og:description"
          content="Discover Blivr Ltd’s mission and vision — empowering brands through creativity, innovation, and professionalism."
        />
        <meta property="og:image" content={aboutImg} />
        <meta property="og:url" content="https://blivr.co.uk/about" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://blivr.co.uk/about" />
      </Helmet>

      <main className="bg-white">
        {/* Hero */}
        <section className="relative bg-[#04172A] py-28">
          <div className="max-w-7xl mx-auto px-6 pt-14 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white"
            >
              About
            </motion.h1>

            {/* Breadcrumb */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mt-4 flex justify-center"
            >
<Breadcrumb
  items={[
    { label: "Home", path: "/", color: "text-gray-500" },  // custom color for Home
    { label: "About", color: "text-white text-lg font-medium" }
  ]}
/>


            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-white/80 mt-4 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
            >
              Creativity, Innovation, Professionalism — empowering brands with
              compelling multimedia solutions.
            </motion.p>
          </div>
        </section>

        {/* Overview / Story */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
            {/* Left Text */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#04172A] relative inline-block">
                Overview
                <motion.span
                  initial={{ width: 0 }}
                  whileInView={{ width: "60%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="absolute left-0 -bottom-2 h-1 rounded-full bg-gradient-to-r from-[#AF3B01] via-[#04172A] to-[#AF3B01]"
                ></motion.span>
              </h2>

              <p className="text-gray-700 text-lg leading-relaxed">
                Blivr Ltd is a dynamic multimedia and media communications startup
                based in Kettering, Northamptonshire, UK. Founded on the principles
                of creativity, innovation, and professionalism, Blivr Ltd delivers
                comprehensive multimedia solutions tailored to meet the diverse
                needs of businesses, organizations, and individuals. With expertise
                across various domains, including graphic design, video production,
                photography, digital marketing, documentary creation, and corporate
                branding, Blivr Ltd is committed to helping clients bring their
                visions to life and achieve their communication goals effectively.
              </p>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative flex justify-center"
            >
              <img
                src={aboutImg}
                alt="Blivr team or media"
                className="rounded-2xl object-cover w-full md:w-[500px] shadow-xl"
              />
            </motion.div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="p-8 bg-white rounded-3xl shadow-md"
            >
              <h3 className="text-2xl font-bold text-[#04172A] mb-4 relative inline-block">
                Mission
                <motion.span
                  initial={{ width: 0 }}
                  whileInView={{ width: "50%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="absolute left-0 -bottom-2 h-1 rounded-full bg-gradient-to-r from-[#AF3B01] via-[#04172A] to-[#AF3B01]"
                ></motion.span>
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                At Blivr Ltd, our mission is to empower businesses and individuals
                with cutting-edge multimedia solutions that inspire, engage, and
                drive results. We aim to be a trusted partner in shaping compelling
                narratives and visuals that amplify brand presence and leave lasting
                impressions.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="p-8 bg-white rounded-3xl shadow-md"
            >
              <h3 className="text-2xl font-bold text-[#04172A] mb-4 relative inline-block">
                Vision
                <motion.span
                  initial={{ width: 0 }}
                  whileInView={{ width: "50%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="absolute left-0 -bottom-2 h-1 rounded-full bg-gradient-to-r from-[#AF3B01] via-[#04172A] to-[#AF3B01]"
                ></motion.span>
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                Our vision is to become a leading multimedia agency in the UK, known
                for delivering innovative, high-quality, and impactful communication
                strategies that transform ideas into success stories.
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <WhyChooseUs />
      <CTA />
    </>
  );
}
