import { Link } from "react-router-dom";
import designImage from "../assets/design.png";
import cargif from "../assets/cargif.gif";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="
        relative bg-white
        flex flex-col md:flex-row
        items-center justify-between
        mx-auto
        mt-16 md:mt-20
        px-4 sm:px-8 md:px-16 lg:px-20
        py-16 md:py-24
        font-[Poppins]
        max-w-[1440px]
        min-h-[500px]
        gap-10 sm:gap-12 md:gap-16 lg:gap-20
        overflow-hidden
      "
    >
      {/* Left Text Section */}
      <motion.div
        className="order-2 md:order-1 md:w-1/2 text-center md:text-left space-y-6 z-10"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.h1
          className="
            text-3xl sm:text-4xl md:text-5xl lg:text-6xl
            font-semibold leading-tight text-black
          "
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1 }}
        >
          Why <span className="text-[#128C7E] font-semibold">Wait</span> in
          Line?
          <br />
          Shine in <span className="text-[#128C7E] font-semibold">No Time</span>
        </motion.h1>

        <motion.p
          className="
            text-[#555]
            text-sm sm:text-base md:text-lg
            leading-relaxed
            max-w-md
            mx-auto md:mx-0
          "
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          Find, book, and manage nearby car wash services anytime, anywhere.
          Trusted stations, easy scheduling, and real-time cleaning updates —
          all in one app.
        </motion.p>

        <motion.div
          className="flex flex-row
            flex-wrap
            items-center justify-center md:justify-start
            gap-3 sm:gap-4
            relative z-10
          "
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          <Link
            to="/book"
            className="
              bg-[#128C7E]
              text-white
              px-6 sm:px-8 py-3
              rounded-full
              text-sm sm:text-base
              font-medium
              hover:bg-black hover:text-white
              transition-all duration-200
              flex items-center gap-2
              shadow-md
            "
          >
            Book Now
            <span className="text-white text-lg">➜</span>
          </Link>

          <button
            onClick={() => {
              const section = document.getElementById("how-it-works");
              if (!section) return;

              const yOffset = -80; // adjust if you have fixed navbar
              const y =
                section.getBoundingClientRect().top +
                window.pageYOffset +
                yOffset;

              window.scrollTo({
                top: y,
                behavior: "smooth",
              });
            }}
            className="
    border border-[#128C7E]
    text-[#128C7E]
    px-6 sm:px-8 py-3
    rounded-full
    text-sm sm:text-base
    font-medium
    hover:bg-[#128C7E] hover:text-white
    transition-all duration-200
    flex items-center justify-center
    shadow-md
  "
          >
            How it Works
          </button>
        </motion.div>
      </motion.div>

      {/* Right Image Section */}
      <motion.div
        className="order-1 md:order-2 relative md:w-1/2 mt-10 md:mt-0 flex justify-center md:justify-end"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Decorative Design */}
        <motion.img
          src={designImage}
          alt="Background Design"
          className="
            absolute
            object-contain
            pointer-events-none
            z-0
            opacity-50
            hidden md:block
            w-[520px] sm:w-[600px] md:w-[700px] lg:w-[780px]
          "
          style={{
            bottom: "-60px",
            right: "-160px",
          }}
          animate={{ rotate: [0, 3, -3, 0] }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
        />

        {/* Main Hero Image (NO animation) */}
        <img
          src={cargif}
          alt="Car Wash Service"
          className="
            relative z-[1]
            w-[85%] sm:w-[450px] md:w-[520px] lg:w-[560px]
            h-auto
            object-cover
            rounded-tl-[150px] sm:rounded-tl-[180px] md:rounded-tl-[200px]
            rounded-br-[150px] sm:rounded-br-[180px] md:rounded-br-[200px]
            shadow-xl
          "
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
