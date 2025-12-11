import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";
import logo from "../assets/logo.svg";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/services", label: "Services" },
    { path: "/gallery", label: "Gallery" },
    { path: "/contact", label: "Contact" },
    { path: "/blog", label: "Blog" },
  ];

  return (
    <nav className="bg-white shadow fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <img src={logo} alt="Blivr Logo" className="h-10 w-auto" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex flex-1 justify-center space-x-8">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? "text-[#AF3B01] font-medium"
                  : "text-gray-700 hover:text-[#AF3B01] transition"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop Phone Button */}
        <div className="hidden md:flex items-center">
          <a
            href="tel:+441234567890"
            className="flex items-center gap-2 border border-[#AF3B01] text-[#AF3B01] px-4 py-2 rounded-full hover:bg-[#AF3B01] hover:text-white transition"
          >
            <Phone className="w-5 h-5" />
            <span className="font-medium">+44 7778 628272</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(true)}
        >
          <Menu />
        </button>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white shadow-xl transform transition-transform duration-300 z-50 ${
          open ? "translate-x-0" : "translate-x-full"
        } flex flex-col justify-between`}
      >
        <div className="px-6 py-6">
          {/* Top: Logo + Close Button */}
          <div className="flex items-center justify-between mb-10">
            <Link to="/" onClick={() => setOpen(false)}>
              <img src={logo} alt="Blivr Logo" className="h-10 w-auto" />
            </Link>
            <button onClick={() => setOpen(false)} className="text-gray-700">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Links with fade bottom borders */}
          <div className="flex flex-col">
            {links.map((link, index) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-gray-800 font-medium hover:text-[#AF3B01] transition text-lg py-4 relative ${
                    isActive ? "text-[#AF3B01]" : ""
                  }`
                }
                onClick={() => setOpen(false)}
              >
                {link.label}
                {/* Fade border */}
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-300 to-transparent"></span>
              </NavLink>
            ))}
          </div>
        </div>

        {/* Bottom Phone Button */}
        <div className="px-6 pb-8">
          <a
            href="tel:+441234567890"
            className="flex items-center gap-2 border border-[#AF3B01] text-[#AF3B01] px-4 py-2 rounded-full hover:bg-[#AF3B01] hover:text-white transition w-max"
          >
            <Phone className="w-5 h-5" />
            <span className="font-medium">+44 7778 628272</span>
          </a>
        </div>
      </div>

      {/* Blurred Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={() => setOpen(false)}
        ></div>
      )}
    </nav>
  );
}
