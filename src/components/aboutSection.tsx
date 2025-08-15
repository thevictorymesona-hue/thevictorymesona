import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Building2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import BookCTA from "./downloadTvmBook";

const AboutSection: React.FC = () => {
  useScrollToTop(); // Call the hook here

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.3, ease: "easeInOut" },
    },
  };

  return (
    <>
      <section className="bg-[#2B2A6B]  py-16 px-4 md:mt-24 md:py-8 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
            {/* Image layout */}
            <motion.div
              className="relative"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="relative flex justify-center gap-6 ">

                <motion.div
                  className="md:absolute md:bottom-[-220px] bottom-[0px] md:left-1/2 transform md:-translate-x-1/2 w-full h-80 md:w-80 md:h-96 lg:w-96 lg:h-[480px] rounded-2xl overflow-hidden shadow-lg"
                  variants={imageVariants}
                  whileHover="hover"
                  animate={{
                    y: [-3, 7, -3],
                    transition: {
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1,
                    },
                  }}
                >
                  <img
                    src="/IMG_1220-1.webp"
                    alt="Smiling professional"
                    className="w-full h-full object-cover"
                    style={{
                      filter: "grayscale(1) brightness(1) sepia(1) hue-rotate(210deg) saturate(8)"
                    }}
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Text content */}
            <motion.div
              className="space-y-6 md:space-y-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.div
                variants={itemVariants}
                className="flex items-center space-x-3"
              >
                <div className="w-12 h-px bg-[#FBB516]"></div>
                <span className="text-sm font-medium text-[#FBB516] tracking-wider uppercase">
                  About TVM
                </span>
              </motion.div>

              <motion.h2
                variants={itemVariants}
                className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#ffffff] leading-tight"
              >
                Meet Victory 
                
                <br />
                <span className="text-[#FBB516]"></span>
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className="text-gray-300 text-base md:text-lg leading-relaxed max-w-xl text-justify"
              >Victory Mesona has worn many hats throughout her career, evolving from a lawyer to one of  Africa’s top growth engineers. Her journey into business development began unexpectedly during her law studies, where she discovered her passion through volunteering. Her impact was immediate and profound, setting the foundation for a career defined by growth and transformation. Currently she holds a Masters in Entrepreneurship as well as multiple certifications from MCKinsey, Google, LinkedIn etc       
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="flex flex-wrap justify-center sm:justify-start md:gap-4 gap-2 pt-4"
              >
                <Link to="/aboutTVM">
                  <Button
                    className="bg-[#FBB516] hover:bg-[#2B2A6B] text-white rounded-none font-medium transition-all duration-300 group text-sm px-2 py-2 md:text-base md:px-8 md:py-3"
                  >
                    <span className="flex items-center md:gap-2">
                      Learn More About TVM
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button
                    variant="outline"
                    className="border-gray-300 text-gray-300 hover:bg-gray-50 hover:text-black rounded-none font-medium transition-all duration-300 group text-sm px-2 py-2 md:text-base md:px-8 md:py-3"
                  >
                    <span className="flex items-center md:gap-2">
                      <Building2 className="font-bold w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                      Book Victory to Speak
                    </span>
                  </Button>
                </Link> 
              </motion.div>
              <div className="md:mt-16 mt-12 text-base text-white md:text-2xl font-extrabold">
                "Growth isn’t just about numbers; it’s about people, purpose,
                and creating value that lasts" – Victory Mesona
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <BookCTA />
    </>
  );
};

export default AboutSection;
