import { motion } from "framer-motion";
import HeroSection from "@/components/ui/herosection";
import AboutApp from "@/components/ui/aboutapp";
import AppFeatures from "@/components/ui/appfeature";
import HowItWorks from "@/components/ui/howitworks";
import ReadyToGetStarted from "@/components/ui/readytogetstarted";
import BusinessGrowth from "@/components/ui/businessgrowth";
import ShinrStory from "@/components/ui/shinrstory";
import Community from "@/components/ui/community";

const Home = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  } as const;

  return (
    <>
     <div className="w-full bg-white">
      <HeroSection />
      
      <motion.div 
        id="about"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        <AboutApp />
      </motion.div>

      <motion.div 
        id="features"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        <AppFeatures />
      </motion.div>

      <motion.div 
        id="why-shinr"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        <HowItWorks />
      </motion.div>

      <motion.div 
        id="partner"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        <ReadyToGetStarted />
      </motion.div>

      <motion.div 
        id="business-growth"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        <BusinessGrowth />
      </motion.div>
      
      <motion.div 
        id="shinr-story"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        <ShinrStory />
      </motion.div>

      <motion.div 
        id="community"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        <Community />
      </motion.div>
     </div>
    </>
  );
};

export default Home;
