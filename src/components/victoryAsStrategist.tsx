import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Star,
  TrendingUp,
  Users,
  Target,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { useRef } from "react";

export const VictoryAsStrategist = () => {
  const expertiseRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
 // const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const partners: { name: string; image: string }[] = [
    { name: "Microsoft", image: "/logos/microsoft_logo.png" },
    { name: "Google", image: "/logos/google_logo.png" },
    { name: "WEF", image: "/logos/wef.png" },
    { name: "ILO", image: "/logos/ilo.png" },
    { name: "AWS", image: "/logos/aws.png" },
    { name: "UBS", image: "/logos/ubs.png" },
    { name: "Nexford University", image: "/logos/nexford.svg" },
    { name: "ACCA", image: "/logos/acca.png" },
    { name: "Cowrywise", image: "/logos/cowrywise.svg" },
    { name: "Risevest", image: "/logos/risevest.svg" },
    { name: "Ethiopian Airlines", image: "/logos/ethiopian-airlines.png" },
    { name: "Guinness", image: "/logos/guinness.png" },
    // { name: "JOOPSA", image: "/logos/joopsa.png" },
    { name: "Wema Bank", image: "/logos/wema-bank.svg" },
    { name: "Jumia", image: "/logos/Jumia.png" },
    { name: "Glovo", image: "/logos/Glovo.svg" },
    { name: "NNPC", image: "/logos/NNPC.png" },
  ];

  const expertise = [
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Spearheads transformative business growth initiatives",
      description:
        "across product development, customer acquisition, and regional expansion, achieving measurable outcomes.",
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Designs and implements growth strategies",
      description:
        "that aligns customer success campaigns with operational goals, increasing brand presence and engagement.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Optimizes organizational performance",
      description:
        "by leading process improvements and developing data-informed strategies through multivariate A/B testing.",
    },
  ];

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat text-white overflow-hidden relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
      }}
    >
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/90"></div>

      {/* Floating Background Elements */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 opacity-20"
      >
        <div className="absolute top-90 left-10 w-72 h-72 bg-[#2B2A6B] rounded-full blur-3xl"></div>
        <div className="absolute top-60 right-20 w-96 h-96 bg-orage-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-[#2B2A6B] rounded-full blur-3xl"></div>
        <img
          src="/tvm_strategist.JPG"
          className="md:max-w-full md:max-h-full opacity-80"
        ></img>{" "}
      </motion.div>

      {/* Revenue Achievement Banner */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className=" top-0 left-0 right-0 bg-[#FBB516] text-white py-3 px-4 text-center font-bold text-sm md:text-base z-50"
      >
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Generated $500,000+ in revenue by securing high-profile strategic
          partnerships and expanding B2B markets across West Africa
        </motion.div>
      </motion.div>

      {/* Hero Section */}
      <div className="relative z-10  pt-20 pb-16">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-8 "
            >
              {/* <div className="w-32 h-32 mx-auto bg-gradient-to-br from-purple-400 to-blue-600 rounded-full flex items-center justify-center mb-6">
                <span className="text-4xl font-bold">VM</span>
              </div> */}
            </motion.div>

            {/* <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-4xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent"
            >
             
            </motion.h1> */}

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-6xl md:text-5xl font-black mb-8 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent"
            >
              Top African Growth Engineer
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className=" backdrop-blur-md text-xl md:text-xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed"
            >
              Victory Mesona is a results-driven growth strategist with a
              remarkable ability to drive exponential business growth, forge
              strategic partnerships, and streamline operations. With a focus on
              sustainable solutions, she leverages her expertise to empower
              organizations to thrive in competitive markets.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <Link to="#expertise">
                <Button
                  onClick={() => {
                    expertiseRef.current?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  Let's Transform Your Business
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Key Expertise Section */}
      <div
        className="relative z-10 py-20 bg-[#2B2A6B] backdrop-blur-lg"
        ref={expertiseRef}
        id="expertise"
      >
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
              Key Expertise
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {expertise.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group"
              >
                <Card className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 border-purple-500/30 backdrop-blur-sm h-full hover:shadow-2xl transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-6">
                      <div className="p-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mr-4 group-hover:scale-110 transition-transform duration-300">
                        {item.icon}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-white group-hover:text-purple-200 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Partnership & Impact Section */}
      <div className="relative z-10 py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                Partnership Development, Revenue Growth and Impact
              </h2>
              <p className="text-xl md:text-xl text-gray-300 leading-relaxed">
                Victory is cultivating a robust network of partners and
                stakeholders across public and private sectors, collaborating
                with prestigious organizations to expertly,{" "}
                <span className="font-bold text-yellow-400">
                  Amplify brand visibility and reputation
                </span>{" "}
                through strategic partnerships and innovative growth campaigns,
                while using data-driven strategies to{" "}
                <span className="font-bold text-purple-400">
                  Transformed business operations.
                </span>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <div className="relative">
                <img
                  src="/DRC_157.jpg"
                  alt="Partnership and collaboration"
                  className="rounded-2xl shadow-2xl w-full h-[400px] object-cover scale-x-[-1]"
                  style={{
                    filter:
                      "grayscale(1) brightness(1) sepia(1) hue-rotate(210deg) saturate(8)",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 to-blue-600/20 rounded-2xl"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="relative z-10 py-20 bg-black/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Card className="bg-gradient-to-br from-purple-900/70 to-blue-900/70 border-purple-500/50 backdrop-blur-sm">
              <CardContent className="p-12">
                <div className="flex justify-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-8 h-8 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <blockquote className="text-2xl md:text-2xl font-medium text-gray-100 mb-6 italic">
                  "Victory's strategic vision and hands-on leadership took our
                  business from local presence to regional powerhouse. Her
                  growth frameworks and partnerships made all the difference."
                </blockquote>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Impact Statement */}
      <div className="relative z-10 py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="order-1"
            >
              <div className="relative">
                <img
                  src="/IMG-20240601-WA0009.jpg"
                  alt="Business impact and growth"
                  className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
                   style={{
                    filter:
                      "grayscale(1) brightness(1) sepia(1) hue-rotate(210deg) saturate(8)",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 to-blue-600/20 rounded-2xl"></div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="order-2"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                Impact Statement
              </h2>
              <p className="text-xl md:text-xl text-gray-300 leading-relaxed mb-12">
                Victory's expertise in business development lies not just in
                identifying growth opportunities but in executing strategies
                that translate potential into tangible results. Through her
                leadership, businesses have scaled, partnerships have
                flourished, and social impact projects have reached thousands.
              </p>

              <Card className="bg-gradient-to-br from-purple-900/70 to-blue-900/70 border-purple-500/50 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-6 h-6 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                  <blockquote className="text-lg md:text-xl font-medium text-gray-100 italic">
                    "Victory's business acumen and strategic foresight allowed
                    us to unlock new markets and exceed our growth targets. Her
                    ability to cultivate partnerships is unparalleled."
                  </blockquote>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative z-10 py-20 bg-gradient-to-r from-purple-900/90 to-blue-900/90 backdrop-blur-sm">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
                Ready to Transform Your Business?
              </h2>
              <p className="text-xl md:text-xl text-gray-200 mb-12 leading-relaxed">
                Partner with Victory to unlock your organization's growth
                potential. Let's build strategies that deliver transformative
                results today.
              </p>
              <Link to="/contact">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black px-12 py-6 text-xl font-bold rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  Start Your Transformation
                  <ArrowRight className="ml-3 w-6 h-6" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <div className="relative">
                <img
                  src="/VIC-14-crtd.jpg"
                  alt="Business transformation and success"
                  className="rounded-2xl shadow-2xl w-full md:h-[600px] object-cover "
                   style={{
                    filter:
                      "grayscale(1) brightness(1) sepia(1) hue-rotate(210deg) saturate(8)",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400/20 to-orange-500/20 rounded-2xl"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Partners Section */}
      <div className="relative z-10 py-16 bg-black/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-8 text-gray-300">
              Collaborated with Industry Leaders
            </h3>
            <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-9 gap-4 md:gap-6">
              {partners.map((partner, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1 }}
                  className="bg-white backdrop-blur-sm rounded-lg p-3 md:p-4 flex items-center justify-center hover:bg-gray-400 transition-all duration-300"
                >
                  <img
                    src={partner.image}
                    alt={partner.name}
                    className="h-8 md:h-10 object-contain text-black"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
