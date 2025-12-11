import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook, Twitter } from "lucide-react";
import { Helmet } from "react-helmet-async";
import aboutImg from "../assets/about.webp";
import Breadcrumb from "../components/Breadcrumbs/Breadcrumb.jsx";
import ContactForm from "../components/ContactForm/ContactForm.jsx";

export default function ContactPage() {
  return (
    <>
      {/* ✅ SEO */}
      <Helmet>
        <title>Contact Blivr Ltd | Creative Multimedia & Media Communications Agency UK</title>
        <meta
          name="description"
          content="Contact Blivr Ltd — a dynamic multimedia and communications agency in Kettering, UK. We specialize in design, video, photography, branding, and digital storytelling."
        />
        <meta name="keywords" content="Blivr Ltd, multimedia agency, UK media company, video production, branding, photography, digital marketing" />
        <meta property="og:title" content="Contact Blivr Ltd | Creative Multimedia Agency UK" />
        <meta
          property="og:description"
          content="Partner with Blivr Ltd to elevate your brand’s story and achieve exceptional results."
        />
        <meta property="og:image" content={aboutImg} />
        <meta property="og:url" content="https://blivr.co.uk/contact" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://blivr.co.uk/contact" />
      </Helmet>

      <main className="bg-white relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute -top-32 -left-32 w-[400px] h-[400px] bg-[#AF3B01]/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-[#04172A]/20 rounded-full blur-3xl"></div>

        {/* Hero Section */}
        <section className="bg-[#04172A] py-24 relative flex flex-col items-center justify-center text-center z-10">
          <div className="max-w-7xl mx-auto pt-10 px-6 text-center space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-2"
            >
              Contact Us
            </motion.h1>

            {/* Center breadcrumb */}
            <div className="flex justify-center">
              <Breadcrumb
                items={[
                  { label: "Home", path: "/", color: "text-gray-300 text-base" },
                  { label: "Contact", color: "text-white text-lg font-medium" }
                ]}
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-300 mt-2 max-w-2xl text-lg"
            >
              At Blivr Ltd, we don’t just create content; we create connections. Partner with us to elevate your brand’s story and achieve exceptional results.
            </motion.p>
          </div>
        </section>

        {/* Contact Info + Form */}
        <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 relative z-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#04172A]">
              Get in Touch
            </h2>
            <p className="text-gray-700">
              Our office is conveniently located in Kettering, Northamptonshire, centrally providing us with easy access to serve clients across the UK.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <MapPin className="text-[#AF3B01] w-6 h-6" />
                <span>
                  Address: 320 Bath Road, Kettering, Northamptonshire, United Kingdom
                </span>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="text-[#AF3B01] w-6 h-6" />
                <span>Phone: +44 7778 628272</span>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="text-[#AF3B01] w-6 h-6" />
                <span>Email: hello@blivr.co.uk</span>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <a
                href="https://www.linkedin.com/company/blivr-ltd/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6 text-[#04172A] hover:text-[#AF3B01] transition" />
              </a>
              <a
                href="https://www.instagram.com/blivr_ltd/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6 text-[#04172A] hover:text-[#AF3B01] transition" />
              </a>
              <a
                href="https://x.com/blivr_ltd"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X"
              >
                <Twitter className="w-6 h-6 text-[#04172A] hover:text-[#AF3B01] transition" />
              </a>
              <a
                href="https://web.facebook.com/profile.php?id=100070260150066"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <Facebook className="w-6 h-6 text-[#04172A] hover:text-[#AF3B01] transition" />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <ContactForm />
        </section>
      </main>
    </>
  );
}
