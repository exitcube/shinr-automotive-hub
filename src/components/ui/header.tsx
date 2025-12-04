import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { animate } from "framer-motion";
import logo from "../../assets/logo/sr_black.png";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: "About", id: "about" },
    { name: "Features", id: "features" },
    { name: "Why Shinr", id: "why-shinr" },
    { name: "Partner", id: "partner" },
  ];

  const smoothScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80; // Offset for sticky header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY + yOffset;

      animate(window.scrollY, offsetPosition, {
        type: "spring",
        stiffness: 100,
        damping: 20,
        mass: 1,
        onUpdate: (value) => {
          window.scrollTo(0, value);
        },
      });
    }
  };

  const handleScroll = (id: string) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        smoothScrollTo(id);
      }, 100);
    } else {
      smoothScrollTo(id);
    }
    setMenuOpen(false);
  };

  return (
    <header
      className="
        fixed top-0 z-50
        w-full
        bg-[#F5F5F5]
        shadow-sm
        opacity-100
      "
    >
      <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-8 md:px-10 lg:px-20 py-4 md:py-5">
        <div className="flex items-center justify-between w-full">
        {/* Logo + Brand Name */}
        <Link to="/" className="flex items-center space-x-2">
          <img
            src={logo}
            alt="Shinr Logo"
            className="w-24 h-10 object-contain"
          />
        </Link>

        {/* Right side - NavLinks + Contact */}
        <div className="flex items-center space-x-4 md:space-x-8">
          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleScroll(link.id)}
                className="text-gray-600 hover:text-green-600 font-medium transition cursor-pointer bg-transparent border-none"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Contact Button */}
          <Link
            to="/contact"
            className="hidden md:inline-block bg-[#128C7E] text-white px-5 py-2 rounded-full font-medium hover:bg-green-700 transition"
          >
            Contact
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-700 p-2"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
        </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#F5F5F5] border-t shadow-lg">
          <nav className="flex flex-col items-center py-4 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleScroll(link.id)}
                className="text-gray-600 hover:text-green-600 font-medium transition cursor-pointer bg-transparent border-none"
              >
                {link.name}
              </button>
            ))}
             <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="bg-green-600 text-white px-4 py-2 rounded-full font-medium hover:bg-green-700 transition"
              >
                Contact
              </Link>
          </nav>
        </div>
      )}
      </div>
    </header>
  );
};

export default Header;
