import { LayoutDashboard, Calendar, Tag } from "lucide-react";
import heroImage from "../assets/contact.png";
import logo from "../assets/logo/shinr_white.svg";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Contact = () => {
  return (
    <div className="font-[Poppins]">
      {/* Hero Section */}
      <section className="relative w-full h-[500px] md:h-[600px] overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Car Wash Workshop"
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Header Logo */}
        <div className="absolute top-0 left-0 z-20 p-6 md:p-10">
           <a href="/">
            <img src={logo} alt="Shinr Logo" className="h-full md:h-16 w-auto" />
           </a>
        </div>

        {/* Content */}
        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-4 sm:px-8 md:px-16 lg:px-20 flex flex-col md:flex-row items-center md:items-center justify-between gap-8">
          {/* Text Content */}
          <div className="text-white max-w-xl mt-20 md:mt-0">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Access to <span className="text-[#00A878]">Shinr</span> tools
              <br />
              and support
            </h1>
          </div>

          {/* Get Started Card */}
          <div className="bg-[#128C7E] p-6 rounded-xl w-full max-w-md shadow-lg mt-8 md:mt-0">
            <h2 className="text-white text-xl font-semibold mb-4">Get Started</h2>
            <div className="space-y-4">
              <Input
                type="tel"
                placeholder="Enter Mobile Number"
                className="bg-transparent border-white/30 text-white placeholder:text-white/70 h-12"
              />
              <Button className="w-full bg-white text-[#128C7E] hover:bg-gray-100 font-medium h-12 text-base">
                Request Call
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-16 lg:px-20 flex flex-col md:flex-row gap-12 md:gap-24">
          {/* Left Text */}
          <div className="md:w-1/2 space-y-4">
            <p className="text-gray-500 text-lg">In just 5 easy steps</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#322E2E]">
              From offline to online in just 24hrs!
            </h2>
            <Button className="bg-[#128C7E] hover:bg-[#0e6b5e] text-white rounded-full px-8 py-6 text-lg mt-6">
              Get Started
            </Button>
          </div>

          {/* Right Steps List */}
          <div className="md:w-1/2 space-y-8 relative pl-8 border-l-2 border-[#128C7E]/20">
            {[
              { step: "STEP 1", title: "Download Shinr Vendor App" },
              { step: "STEP 2", title: "Register using your phone number" },
              { step: "STEP 3", title: "Enter Center Details" },
              { step: "STEP 4", title: "KYC Verification" },
              { step: "STEP 5", title: "You're Live On Shinr" },
            ].map((item, index) => (
              <div key={index} className="relative">
                {/* Timeline Dot */}
                <div className="absolute -left-[39px] top-1 w-5 h-5 rounded-full bg-[#128C7E] border-4 border-white shadow-sm"></div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                  {item.step}
                </p>
                <h3 className="text-xl font-medium text-[#322E2E]">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Shinr Section */}
      <section className="py-16 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-16 lg:px-20 text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#322E2E]">
            Why Choose <span className="text-[#00A878]">Shinr</span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Experience the future of car wash services with cutting-edge features
            designed for both customers and vendors.
          </p>
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-16 lg:px-20 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Feature 1 */}
          <div className="text-left">
            <div className="w-12 h-12 bg-[#128C7E] rounded-lg flex items-center justify-center mb-6">
              <LayoutDashboard className="text-white w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-[#322E2E]">
              Smart Dashboard for Vendors
            </h3>
            <p className="text-gray-500 leading-relaxed">
              Comprehensive analytics and booking management tools to grow your
              business efficiently.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="text-left">
            <div className="w-12 h-12 bg-[#128C7E] rounded-lg flex items-center justify-center mb-6">
              <Calendar className="text-white w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-[#322E2E]">
              Easy Booking for Customers
            </h3>
            <p className="text-gray-500 leading-relaxed">
              Seamless booking experience with real-time availability and
              instant confirmations.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="text-left">
            <div className="w-12 h-12 bg-[#128C7E] rounded-lg flex items-center justify-center mb-6">
              <Tag className="text-white w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-[#322E2E]">
              Exclusive Offers & Rewards
            </h3>
            <p className="text-gray-500 leading-relaxed">
              Unlock special deals, loyalty points, and seasonal offers for
              regular customers.
            </p>
          </div>
        </div>
      </section>

      {/* Partnership Application Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#00A878] mb-2">
              Ready to Get Started?
            </h2>
            <p className="text-gray-500">
              Fill out the application below and we'll get back to you within 24
              hours.
            </p>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-[#322E2E] mb-2">
                Partnership Application
              </h3>
              <p className="text-gray-500">
                Tell us about your car wash business and let's grow together.
              </p>
            </div>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-6 text-black">
              <div className="space-y-2">
                <Label htmlFor="businessName" className="after:content-['*'] after:ml-0.5 after:text-red-500">Business Name</Label>
                <Input id="businessName" placeholder="Your Car Wash Business" className="bg-gray-50 border-0" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ownerName" className="after:content-['*'] after:ml-0.5 after:text-red-500">Owner Name</Label>
                <Input id="ownerName" placeholder="Your full name" className="bg-gray-50 border-0" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="after:content-['*'] after:ml-0.5 after:text-red-500">Email Address</Label>
                <Input id="email" type="email" placeholder="you@example.com" className="bg-gray-50 border-0" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="after:content-['*'] after:ml-0.5 after:text-red-500">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="Enter your mobile number" className="bg-gray-50 border-0" />
              </div>

              <div className="col-span-1 md:col-span-2 space-y-2">
                <Label htmlFor="address" className="after:content-['*'] after:ml-0.5 after:text-red-500">Business Address</Label>
                <Input id="address" placeholder="Enter business address" className="bg-gray-50 border-0" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="city" className="after:content-['*'] after:ml-0.5 after:text-red-500">City</Label>
                <Input id="city" placeholder="City" className="bg-gray-50 border-0" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="state" className="after:content-['*'] after:ml-0.5 after:text-red-500">State</Label>
                <Select>
                  <SelectTrigger className="bg-gray-50 border-0">
                    <SelectValue placeholder="State" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kerala">Kerala</SelectItem>
                    <SelectItem value="tamilnadu">Tamil Nadu</SelectItem>
                    <SelectItem value="karnataka">Karnataka</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="zip" className="after:content-['*'] after:ml-0.5 after:text-red-500">ZIP Code</Label>
                <Input id="zip" placeholder="ZIP Code" className="bg-gray-50 border-0" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="businessType" className="after:content-['*'] after:ml-0.5 after:text-red-500">Business Type</Label>
                <Select>
                  <SelectTrigger className="bg-gray-50 border-0">
                    <SelectValue placeholder="Select Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full-service">Full Service</SelectItem>
                    <SelectItem value="self-service">Self Service</SelectItem>
                    <SelectItem value="automated">Automated</SelectItem>
                    <SelectItem value="detailing">Detailing</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="years" className="after:content-['*'] after:ml-0.5 after:text-red-500">Years in Business</Label>
                <Select>
                  <SelectTrigger className="bg-gray-50 border-0">
                    <SelectValue placeholder="Experience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0-1">Less than 1 year</SelectItem>
                    <SelectItem value="1-3">1-3 years</SelectItem>
                    <SelectItem value="3-5">3-5 years</SelectItem>
                    <SelectItem value="5+">5+ years</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="col-span-1 md:col-span-2 space-y-2">
                <Label htmlFor="services">Services Offered</Label>
                <Textarea
                  id="services"
                  placeholder="Describe the services we offer (e.g. foam wash, premium wash, detailing, wiring...)"
                  className="bg-gray-50 border-0 min-h-[100px]"
                />
              </div>

              <div className="col-span-1 md:col-span-2 space-y-2">
                <Label htmlFor="additional">Additional Information</Label>
                <Textarea
                  id="additional"
                  placeholder="Tell us more about your business and why you'd like to partner with us"
                  className="bg-gray-50 border-0 min-h-[100px]"
                />
              </div>

              <div className="col-span-1 md:col-span-2 flex justify-end mt-4">
                <Button className="bg-[#128C7E] hover:bg-[#0e6b5e] text-white px-8 py-6 text-lg rounded-full w-full md:w-auto">
                  Submit Application
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

