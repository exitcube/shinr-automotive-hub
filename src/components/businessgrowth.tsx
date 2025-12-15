import {
  Users,
  LayoutDashboard,
  Megaphone,
  Heart,
  Percent,
  Clock,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import businessGrowImage from "@/assets/Business_grow.png";
import { motion } from "framer-motion";

const features = [
  {
    icon: <Users className="w-6 h-6 text-white" />,
    title: "More Customers",
    desc: "Reach thousands of potential customers in your area",
    color: "bg-[#128C7E]",
  },
  {
    icon: <LayoutDashboard className="w-6 h-6 text-white" />,
    title: "Smart Dashboard",
    desc: "Manage bookings, payments, and analytics in one place",
    color: "bg-[#128C7E]",
  },
  {
    icon: <Megaphone className="w-6 h-6 text-white" />,
    title: "Local Promotion",
    desc: "Get featured in local search results and recommendations",
    color: "bg-[#128C7E]",
  },
  {
    icon: <Heart className="w-6 h-6 text-white" />,
    title: "Customer Loyalty",
    desc: "Build lasting relationships with repeat customers",
    color: "bg-[#128C7E]",
  },
  {
    icon: <Percent className="w-6 h-6 text-white" />,
    title: "Special Offers",
    desc: "Create and manage promotional campaigns easily",
    color: "bg-[#128C7E]",
  },
  {
    icon: <Clock className="w-6 h-6 text-white" />,
    title: "Time-Saving",
    desc: "Automate scheduling and reduce administrative work",
    color: "bg-[#128C7E]",
  },
];

const BusinessGrowth = () => {
  return (
    <motion.section
      className="relative py-16 md:py-24 bg-[#F0F9F6] font-[Poppins] overflow-hidden"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-16 lg:px-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* Left Content */}
          <motion.div
            className="space-y-8 w-full"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#0F172A]">
                Grow Your Car Wash <br className="hidden md:block" />
                Business with{" "}
                <span className="text-[#128C7E]">Confidence</span>
              </h2>

              <p className="text-gray-600 text-lg">
                More bookings, smarter tools, and better visibility
              </p>

              {/* Desktop Button */}
              <div className="hidden lg:block pt-2">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="bg-[#128C7E] hover:bg-[#0E6A5E] text-white rounded-full px-8 py-6 text-lg font-medium">
                    Register Now
                  </Button>
                </motion.div>
              </div>
            </div>

            {/* Features Grid */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.15 },
                },
              }}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { opacity: 0, y: 40 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  whileHover={{ y: -4 }}
                  className="bg-[#115E59] rounded-xl p-6 text-white transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center mb-4 backdrop-blur-sm">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* Mobile Button */}
            <div className="block lg:hidden w-full pt-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="w-full bg-[#128C7E] hover:bg-[#0E6A5E] text-white rounded-full py-6 text-lg font-medium">
                  Register Now
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column Placeholder */}
          <div className="hidden lg:block"></div>
        </div>
      </div>

      {/* Right Content - Dashboard Image */}
      <motion.div
        className="hidden lg:block absolute top-0 right-0 h-full w-[50%]"
        initial={{ opacity: 0, scale: 0.95, x: 80 }}
        whileInView={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <div className="relative w-full h-full flex items-center">
          <img
            src={businessGrowImage}
            alt="Business Growth Dashboard"
            className="relative z-0 w-full max-w-[900px] ml-10 shadow-2xl rounded-l-2xl object-contain"
          />

          {/* Floating Badge */}
          <motion.div
            className="absolute bottom-36 left-0 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3 z-10"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="bg-green-100 p-2 rounded-lg">
              <TrendingUp className="w-6 h-6 text-[#128C7E]" />
            </div>
            <div>
              <div className="font-bold text-lg text-gray-500">500+</div>
              <div className="text-xs text-gray-500">
                Monthly Bookings
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default BusinessGrowth;
