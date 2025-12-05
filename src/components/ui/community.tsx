import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Riya S",
    role: "Designer",
    content: "Affordable, eco-friendly, and quick. The real-time updates were awesome. I knew exactly when my car would be ready.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100", 
  },
  {
    name: "Vikram K",
    role: "Business Owner",
    content: "Super convenient! Booked a wash at 8 AM before office, and my car was sparkling in 30 minutes.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100",
    highlight: true, // For the blue card style if needed, though image shows white mostly or maybe blue bg for middle one?
    // Looking at the first image, the middle card has a blue background circle for the avatar, but card is white. 
    // Wait, looking closer at the first image...
    // Card 1: White background.
    // Card 2: White background.
    // Card 3: White background.
    // Ah, wait. The second image shows the second card with a BLUE background circle for the avatar?
    // Actually, in the first image, the middle card (Vikram) has a BLUE background for the avatar IMAGE wrapper, or maybe the card itself is white.
    // Let's look at the second image. The second card (Vikram) has a BLUE background circle around the person.
    // The first image also shows Vikram's avatar with a blue background.
    // The cards themselves look like they have a very light background or white.
    // Let's stick to a clean white card design with shadows as shown.
  },
  {
    name: "Neha M.",
    role: "College Lecturer",
    content: "Booking in advance is a game-changer. No more waiting in queues my car is always ready on time!",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100",
  },
];

const Community = () => {
  return (
    <section className="py-12 md:py-24 bg-gradient-to-br from-white to-teal-50/30 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          {/* Left Side - Testimonial Cards */}
          <div className="w-full lg:w-1/2 relative flex flex-col gap-6">
            
            {/* Riya's Card - Left aligned */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-md self-start"
            >
              <Card className="border-none shadow-lg bg-white backdrop-blur-sm border-l-4 border-[#00A878]">
                <CardContent className="p-6 flex gap-4 items-start">
                  <div className="relative">
                     <Avatar className="h-14 w-14 border-2 border-white shadow-sm">
                      <AvatarImage src={testimonials[0].image} alt={testimonials[0].name} />
                      <AvatarFallback>{testimonials[0].name[0]}</AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                        <div>
                            <h4 className="font-bold text-gray-900">{testimonials[0].name}, <span className="text-gray-600 font-normal">{testimonials[0].role}</span></h4>
                        </div>
                         <Quote className="h-5 w-5 text-gray-300 fill-current" />
                    </div>
                    <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                      {testimonials[0].content}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Vikram's Card - Indented/Center aligned */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-full max-w-md self-center lg:ml-auto lg:mr-0 lg:translate-x-12"
            >
              <Card className="border-none shadow-lg bg-white backdrop-blur-sm relative overflow-visible border-l-4 border-[#00A878]"> 
                {/* The image shows Vikram's card might be highlighted or just positioned differently. 
                    I'll give it a slight blue tint to match the vibe if needed, or keep white. 
                    The second image shows a blue background circle for the avatar. 
                */}
                 <CardContent className="p-6 flex gap-4 items-start">
                   <div className="relative">
                    <div className="absolute inset-0 bg-blue-500 rounded-full blur opacity-20"></div>
                    <Avatar className="h-16 w-16 border-4 border-white shadow-md">
                      <AvatarImage src={testimonials[1].image} alt={testimonials[1].name} />
                      <AvatarFallback>{testimonials[1].name[0]}</AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                         <div>
                            <h4 className="font-bold text-gray-900">{testimonials[1].name}, <span className="text-gray-600 font-normal">{testimonials[1].role}</span></h4>
                        </div>
                        <Quote className="h-6 w-6 text-teal-600 fill-current" />
                    </div>
                    <p className="mt-2 text-gray-700 text-sm leading-relaxed font-medium">
                      {testimonials[1].content}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Neha's Card - Left aligned */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="w-full max-w-md self-start"
            >
              <Card className="border-none shadow-lg bg-white backdrop-blur-sm border-l-4 border-[#00A878]">
                <CardContent className="p-6 flex gap-4 items-start">
                   <div className="relative">
                     <Avatar className="h-14 w-14 border-2 border-white shadow-sm">
                      <AvatarImage src={testimonials[2].image} alt={testimonials[2].name} />
                      <AvatarFallback>{testimonials[2].name[0]}</AvatarFallback>
                    </Avatar>
                   </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                         <div>
                            <h4 className="font-bold text-gray-900">{testimonials[2].name}, <span className="text-gray-600 font-normal">{testimonials[2].role}</span></h4>
                        </div>
                        <Quote className="h-5 w-5 text-gray-300 fill-current" />
                    </div>
                    <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                      {testimonials[2].content}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

          </div>

          {/* Right Side - Text Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Hear from Our <br />
                <span className="text-[#00A878]">Community</span>
              </h2>
              <p className="mt-6 text-gray-600 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
                Hear directly from our community of happy car owners and thriving vendors who are experiencing the Shinr difference every day
              </p>
              <div className="mt-8">
                <Button size="lg" className="bg-[#00A878] hover:bg-[#008e65] text-white rounded-full px-8 py-6 text-base font-semibold shadow-lg shadow-teal-200/50">
                  View More
                </Button>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Community;

