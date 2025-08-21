import { motion, AnimatePresence } from "framer-motion";
import { Heart, Rocket } from "lucide-react";
import MovingText from "./movingText";
import { useState } from "react";
import { Helmet } from "react-helmet-async";

const AboutPage = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen bg-[#2B2A6B]">
      {/* Hero Section */}

 <Helmet>
        <title>About Victory Mesona</title>
        <meta
          name="description"
          content="Discover more about Victory Mesona's journey, achievements, and vision for strategic growth and innovation."
        />
        <meta
          property="og:title"
          content="About Victory Mesona | Strategic Business Leader"
        />
        <meta
          property="og:description"
          content="Learn more about Victory Mesona's career, impact, and leadership."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.thevictorymesona.com/aboutTVM" />
      </Helmet>
      
      {/* Main Story Section */}
      <section className="py-10 mt-16 md:mt-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="relative"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-full h-96 p-1">
                  <div className="w-full h-full bg-[#2B2A6B] rounded-3xl flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-full h-full rounded-2xl bg-white  mx-auto mb-4 flex items-center justify-center">
                        <img
                          src="/tvm_about.webp"
                          alt=""
                          className="w-full h-full object-cover"
                          style={{
                            filter:
                              "grayscale(1) brightness(1) sepia(1) hue-rotate(210deg) saturate(8)",
                            mixBlendMode: "multiply",
                          }}
                        />{" "}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <motion.div
                  className="absolute -top-4 -right-4 bg-[#FBB516] rounded-xl p-3"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 6, repeat: Infinity }}
                >
                  <Rocket className="w-6 h-6 text-[#2B2A6B]" />
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-4 bg-[#F26B6B] rounded-xl p-3"
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Heart className="w-6 h-6 text-white" />
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right Column - Story */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-8"
            >
              <motion.div variants={itemVariants}>
                <div className="relative z-10 max-w-6xl mx-auto px-2">
                  <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-center"
                  >
                    <motion.h1
                      variants={itemVariants}
                      className="text-3xl lg:text-4xl font-bold text-white mb-2"
                    >
                      Meet The
                      <motion.span
                        className="font-extrabold block bg-gradient-to-r from-[#FBB516] to-[#F26B6B] bg-clip-text text-transparent"
                        animate={{
                          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        style={{ backgroundSize: "200% 200%" }}
                      >
                        Victory Mesona
                      </motion.span>
                    </motion.h1>
                  </motion.div>
                </div>

                <p className="text-white md:leading-relaxed text-lg md:text-justify">
                  Victory Mesona has worn many hats throughout her career,
                  evolving from a lawyer to one of Africa's top growth
                  engineers. Her journey into business development began
                  unexpectedly during her law studies, where she discovered her
                  passion through volunteering.
                </p>
              </motion.div>

              <motion.div variants={itemVariants}>
                <p className="text-white leading-relaxed text-lg md:text-justify">
                  Her impact was immediate and profound, setting the foundation
                  for a career defined by growth and transformation. Currently
                  she holds a Masters in Entrepreneurship as well as multiple
                  certifications from McKinsey, Google, LinkedIn and more.
                </p>
              </motion.div>

              <motion.div variants={itemVariants}>
                <div className="bg-gradient-to-r from-[#FBB516]/10 to-[#F26B6B]/10 rounded-2xl p-6 border-l-4 border-[#FBB516]">
                  <p className="text-gray-200 md:leading-relaxed md:text-lg md:text-justify">
                    With over 6 years experience, Victory has fast become a
                    dynamic business growth engineer, scaling startups,
                    empowering SMEs, and delivering high-ticket projects for
                    global organizations and Fortune 500 companies. Her
                    portfolio includes successful collaborations with high-value
                    partners like the International Labour Organization, World
                    Economic Forum, AWS, Google, and Salesforce.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          <motion.div variants={itemVariants}>
            <div className="mt-6 bg-gradient-to-r from-[#FBB516]/10 to-[#F26B6B]/10 rounded-2xl p-6 border-l-4 border-[#FBB516]">
              <p className="text-gray-200 md:leading-relaxed md:text-lg md:text-justify">
                With a proven track record of raising over $1 million in sales
                revenue and training 20+ business developers, Victory combines
                strategic leadership with innovative growth strategies to drive
                measurable results.
              </p>
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-4 pt-4">
                      <p className="text-white leading-relaxed md:text-lg md:text-justify">
                        As a global citizen and passionate advocate for the UN
                        Sustainable Development Goals (SDGs), youth leadership,
                        and community development, Victory leverages her
                        expertise as a certified project manager to create
                        meaningful impact across the globe.
                      </p>

                      <p className="text-white leading-relaxed md:text-lg md:text-justify">
                        She has led diverse teams on transformative projects
                        spanning three continents and 22 countries, gaining
                        invaluable insights across industries and markets.
                        Victory's commitment to lifelong learning and her
                        "striving for excellence" ethos make her a sought-after
                        leader in the business growth space.
                      </p>
                      <p className="text-white leading-relaxed md:text-lg md:text-justify">
                        Currently, Victory is the driving force behind Growth
                        Padi, a business growth hub empowering African
                        businesses to scale sustainably. Under her leadership,
                        Growth Padi has supported over 50+ businesses and
                        trained 10+ growth experts in launching or expanding
                        operations, creating lasting value across industries.
                      </p>

                      <p className="text-white leading-relaxed md:text-lg md:text-justify">
                        Victory’s exceptional efforts have earned her multiple
                        accolades, including A Founder of the year award from She
                        Awards, recognition from Hult Prize and topping the 2023
                        Fate Foundation Next Economy Program, reinforcing her as
                        an inspiration for young Nigerian women striving for
                        excellence.
                      </p>
                      <p className="text-white leading-relaxed md:text-lg md:text-justify">
                        Her mission is clear: Building Africa's Finest and
                        Largest Business Growth Engine while empowering African
                        youths to kickstart a career in Growth.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="mt-4 text-[#FBB516] font-semibold hover:underline focus:outline-none"
              >
                {isExpanded ? "See Less" : "See More"}
              </button>
            </div>
          </motion.div>

          <p className="text-white leading-relaxed text-lg"></p>
        </div>
        <div className="mt-8">
          <MovingText />
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
