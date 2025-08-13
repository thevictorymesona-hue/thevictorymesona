import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Crown, Trophy, DollarSign, Calendar } from "lucide-react";

const awards = [
  {
    id: 1,
    title: "Founder of the Year Awards (FOYA)",
    organization: "SHE Awards",
    achievement: "2nd Runner-Up",
    year: 2023,
    icon: <Crown className="w-6 h-6" />,
    color: "from-yellow-400 to-orange-500",
    description:
      "Recognized for outstanding entrepreneurial leadership and innovation",
  },
  {
    id: 2,
    title: "Tony Elumelu Foundation Awardee",
    organization: "Tony Elumelu Foundation",
    achievement: "$5,000 Seed Funding",
    year: 2023,
    icon: <DollarSign className="w-6 h-6" />,
    color: "from-[#F26B6B] to-[#F26B6B]",
    description:
      "Selected for prestigious entrepreneurship program and funding",
  },
  {
    id: 3,
    title: "The Next Economy Program (TNE)",
    organization: "FATE Foundation",
    achievement: "2nd Runner-Up",
    year: 2023,
    icon: <Trophy className="w-6 h-6" />,
    color: "from-purple-400 to-violet-500",
    description:
      "Recognized for innovative business solutions and market impact",
  },
];

export const Awards = () => {
  const [currentAwardIndex, setCurrentAwardIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  // Auto-rotate awards
  useEffect(() => {
    if (isHovering) return;

    const interval = setInterval(() => {
      setCurrentAwardIndex((prev) => (prev + 1) % awards.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovering]);

  return (
    <div className="bg-[#2B2A6B] md:flex md:flex-row flex-col items-center justify-center min-h-screen p-2 md:mt-0 mt-16 md:p-8">
      {/* Awards and Recognition Section */}
      <div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mb-20 bg-[#2B2A6B] md:py-16 py-2"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Awards & Recognition
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 mx-auto rounded-full"></div>
          </div>

          {/* Floating Awards Carousel */}
          <div className="relative overflow-hidden">
            <div className="flex justify-center">
              <div className="relative w-full max-w-4xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentAwardIndex}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.5 }}
                    className="bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/20"
                  >
                    <div className="flex flex-col md:flex-row items-center gap-8">
                      <div
                        className={`p-6 rounded-full bg-gradient-to-r ${awards[currentAwardIndex].color} shadow-2xl text-white`}
                      >
                        {awards[currentAwardIndex].icon}
                      </div>

                      <div className="flex-1 text-center md:text-left">
                        <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-500">
                            {awards[currentAwardIndex].year}
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold text-[#FBB516] mb-2">
                          {awards[currentAwardIndex].title}
                        </h3>
                        <div className="text-lg text-green-400 font-semibold mb-2">
                          {awards[currentAwardIndex].achievement}
                        </div>
                        <div className="text-gray-400 mb-3">
                          {awards[currentAwardIndex].organization}
                        </div>
                        <p className="text-gray-300 text-sm">
                          {awards[currentAwardIndex].description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Award Indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {awards.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentAwardIndex(idx)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    idx === currentAwardIndex
                      ? "bg-gradient-to-r from-yellow-400 to-orange-400 scale-125"
                      : "bg-white/30 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
      <motion.img
        src="/tvm_awards.webp"
        alt="Expertise and Recognition"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
        whileHover={{ scale: 1.05, rotate: -1 }}
        className="md:w-1/2 md:h-1/2 md:p-8 mb-4 rounded-lg scale-x-[-1]"
        style={{
          filter:
            "grayscale(1) brightness(1) sepia(1) hue-rotate(210deg) saturate(8)",
        }}
      />
    </div>
  );
};
