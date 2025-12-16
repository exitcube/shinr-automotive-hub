import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-white px-4 font-[Poppins]">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-9xl font-bold text-[#128C7E]">404</h1>
        <h2 className="text-3xl font-semibold mt-4 text-gray-800">
          Page Not Found
        </h2>
        <p className="text-gray-600 mt-4 max-w-md mx-auto">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>

        <Link
          to="/"
          className="inline-block mt-8 bg-[#128C7E] text-white px-8 py-3 rounded-full font-medium hover:bg-[#0E6D62] transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
        >
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
