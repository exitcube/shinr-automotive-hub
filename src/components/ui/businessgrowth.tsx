import { 
  Users, 
  LayoutDashboard, 
  Megaphone, 
  Heart, 
  Percent, 
  Clock,
  TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import businessGrowImage from "@/assets/Business_grow.png";
import designImage from "@/assets/design.png"; // Reusing design asset if needed or placeholder

const features = [
  {
    icon: <Users className="w-6 h-6 text-white" />,
    title: "More Customers",
    desc: "Reach thousands of potential customers in your area",
    color: "bg-[#128C7E]" // Icon bg color based on image
  },
  {
    icon: <LayoutDashboard className="w-6 h-6 text-white" />,
    title: "Smart Dashboard",
    desc: "Manage bookings, payments, and analytics in one place",
    color: "bg-[#128C7E]"
  },
  {
    icon: <Megaphone className="w-6 h-6 text-white" />,
    title: "Local Promotion",
    desc: "Get featured in local search results and recommendations",
    color: "bg-[#128C7E]"
  },
  {
    icon: <Heart className="w-6 h-6 text-white" />,
    title: "Customer Loyalty",
    desc: "Build lasting relationships with repeat customers",
    color: "bg-[#128C7E]"
  },
  {
    icon: <Percent className="w-6 h-6 text-white" />,
    title: "Special Offers",
    desc: "Create and manage promotional campaigns easily",
    color: "bg-[#128C7E]"
  },
  {
    icon: <Clock className="w-6 h-6 text-white" />,
    title: "Time-Saving",
    desc: "Automate scheduling and reduce administrative work",
    color: "bg-[#128C7E]"
  }
];

const BusinessGrowth = () => {
  return (
    <section className="relative py-16 md:py-24 bg-[#F0F9F6] font-[Poppins] overflow-hidden">
      
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-16 lg:px-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        
        {/* Left Content */}
        <div className="space-y-8 w-full">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#0F172A]">
              Grow Your Car Wash <br className="hidden md:block" />
              Business with <span className="text-[#00A878]">Confidence</span>
            </h2>
            <p className="text-gray-600 text-lg">
              More bookings, smarter tools, and better visibility
            </p>
            
            {/* Desktop Button */}
            <div className="hidden lg:block pt-2">
              <Button className="bg-[#128C7E] hover:bg-[#0E6A5E] text-white rounded-full px-8 py-6 text-lg font-medium">
                Register Now
              </Button>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-[#115E59] rounded-xl p-6 text-white transition-all duration-300 hover:translate-y-[-4px]"
              >
                <div className={`w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center mb-4 backdrop-blur-sm`}>
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Mobile Button */}
          <div className="block lg:hidden w-full pt-4">
             <Button className="w-full bg-[#128C7E] hover:bg-[#0E6A5E] text-white rounded-full py-6 text-lg font-medium">
                Register Now
              </Button>
          </div>
        </div>

        {/* Right Column Placeholder for Grid */}
        <div className="hidden lg:block"></div>

        </div>
      </div>

      {/* Right Content - Dashboard Image Positioned Absolute */}
      <div className="hidden lg:block absolute top-0 right-0 h-full w-[50%]">
        <div className="relative w-full h-full flex items-center">
            {/* Image pushed to right edge, potentially overflowing */}
            <img 
              src={businessGrowImage} 
              alt="Business Growth Dashboard" 
              className="relative z-0 w-full max-w-[900px] ml-10 shadow-2xl rounded-l-2xl object-contain"
            />

            {/* Floating Badge */}
            <div className="absolute bottom-36 left-0 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3 animate-bounce z-10">
              <div className="bg-green-100 p-2 rounded-lg">
                <TrendingUp className="w-6 h-6 text-[#128C7E]" />
              </div>
              <div>
                <div className="font-bold text-lg text-gray-500">500+</div>
                <div className="text-xs text-gray-500">Monthly Bookings</div>
              </div>
            </div>
        </div>
      </div>
      

    </section>
  );
};

export default BusinessGrowth;

