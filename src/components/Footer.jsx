import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook, Twitter } from "lucide-react";
import logo from "../assets/Blivr.png"; // replace with actual logo

export default function Footer() {
  return (
    <footer className="bg-[#04172A] text-gray-300 relative overflow-hidden">
      {/* Glow Accent */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-[#AF3B01]/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-[#AF3B01]/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-12 relative z-10">
        {/* Column 1 - Logo & About */}
        <div>
          <img src={logo} alt="Blivr Logo" className="h-12 mb-6" />
          <p className="text-gray-400 text-sm leading-relaxed">
            Blivr Ltd is a dynamic multimedia and communications startup,
            empowering brands with innovative design, video, and digital
            strategies that inspire and engage.
          </p>
        </div>

        {/* Column 2 - Quick Links */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="/" className="hover:text-[#AF3B01] transition">Home</a></li>
            <li><a href="/about" className="hover:text-[#AF3B01] transition">About</a></li>
            <li><a href="/services" className="hover:text-[#AF3B01] transition">Services</a></li>
            <li><a href="/contact" className="hover:text-[#AF3B01] transition">Contact</a></li>
          </ul>
        </div>

        {/* Column 3 - Services */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Our Services</h3>
          <ul className="space-y-3 text-sm">
            <li>Graphic Design</li>
            <li>Video Production</li>
            <li>Documentary Productions</li>
            <li>Photography</li>
            <li>Digital Marketing</li>
            <li>Corporate Branding</li>
          </ul>
        </div>

        {/* Column 4 - Contact */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Contact</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-[#AF3B01]" />
              Kettering, Northamptonshire, UK
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-[#AF3B01]" />
              +44 7778 628272
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#AF3B01]" />
              hello@blivr.co.uk
            </li>
          </ul>

          {/* Socials */}
          <div className="flex gap-4 mt-6">
            <a
              href="https://www.linkedin.com/company/blivr-ltd/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-[#AF3B01] transition"
            >
              <Linkedin className="w-5 h-5" />
            </a>

            <a
              href="https://www.instagram.com/blivr_ltd/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-[#AF3B01] transition"
            >
              <Instagram className="w-5 h-5" />
            </a>

            <a
              href="https://web.facebook.com/profile.php?id=100070260150066"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-[#AF3B01] transition"
            >
              <Facebook className="w-5 h-5" />
            </a>

            <a
              href="https://x.com/blivr_ltd"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter / X"
              className="hover:text-[#AF3B01] transition"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 text-center py-6 text-sm text-gray-500 relative z-10">
        © {new Date().getFullYear()} Blivr Ltd. All rights reserved.
      </div>
    </footer>
  );
}
