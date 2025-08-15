import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Target,
  TrendingUp,
  Users,
  //Settings,
  // Award,
  Crown,
  Briefcase,
  ChevronRight,
  Star,
  Zap,
  Lightbulb,
  //Building,
  HandHeart,
  Cog,
  GraduationCap,
  Trophy,
  DollarSign,
  Calendar,
} from "lucide-react";
import { Link } from "react-router-dom";

const ExpertiseRecognitionShowcase = () => {
  const [activeSkill, setActiveSkill] = useState<number | null>(null);
  const [currentAwardIndex, setCurrentAwardIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  //const currentYear = new Date().getFullYear();
  const experienceYears = 7;

  const coreCompetencies = [
    {
      id: 1,
      title: "Project Management",
      description:
        "Planning, executing, and delivering complex projects within scope and on time.",
      icon: <Target className="w-8 h-8" />,
      color: "from-[#FBB516] to-yellow-400",
      skills: [
        "Strategic Planning",
        "Risk Management",
        "Resource Allocation",
        "Timeline Optimization",
      ],
      experience: "7+ Years",
    },
    {
      id: 2,
      title: "Growth & Market Expansion Strategy",
      description:
        "Identifying market opportunities and formulating strategies for long-term expansion.",
      icon: <TrendingUp className="w-8 h-8" />,
      color: "from-[#FBB516] to-yellow-400",
      skills: [
        "Market Analysis",
        "Competitive Intelligence",
        "Growth Hacking",
        "Strategic Planning",
      ],
      experience: "7+ Years",
    },
    {
      id: 3,
      title: "Business Development",
      description:
        "Building strategic partnerships and collaborations, optimizing key client relationships, and driving revenue growth.",
      icon: <Briefcase className="w-8 h-8" />,
      color: "from-[#FBB516] to-yellow-400",
      skills: [
        "Partnership Building",
        "Revenue Optimization",
        "Client Relations",
        "Deal Structuring",
      ],
      experience: "7+ Years",
    },
    {
      id: 4,
      title: "Stakeholder Management",
      description:
        "Collaborating effectively with internal teams, clients, and external stakeholders, advancing shared business outcomes.",
      icon: <HandHeart className="w-8 h-8" />,
      color: "from-[#FBB516] to-yellow-400",
      skills: [
        "Communication",
        "Negotiation",
        "Relationship Building",
        "Conflict Resolution",
      ],
      experience: "7+ Years",
    },
    {
      id: 5,
      title: "Operational Excellence",
      description:
        "Building systems, SOPs and frameworks guaranteed to streamline operations, increase and automate value delivery.",
      icon: <Cog className="w-8 h-8" />,
      color: "from-[#FBB516] to-yellow-400",
      skills: [
        "Process Automation",
        "System Design",
        "SOP Development",
        "Quality Assurance",
      ],
      experience: "7+ Years",
    },
    {
      id: 6,
      title: "Team Leadership",
      description:
        "Mentoring and managing teams to enhance productivity and achieve collective goals.",
      icon: <Users className="w-8 h-8" />,
      color: "from-[#FBB516] to-yellow-400",
      skills: [
        "Team Building",
        "Performance Management",
        "Mentoring",
        "Strategic Leadership",
      ],
      experience: "7+ Years",
    },
    {
      id: 7,
      title: "Business Training & Coaching",
      description:
        "Training and coaching founders to launch, scale and expand million dollar initiatives.",
      icon: <GraduationCap className="w-8 h-8" />,
      color: "from-[#FBB516] to-yellow-400",
      skills: [
        "Executive Coaching",
        "Curriculum Development",
        "Scaling Strategies",
        "Founder Mentorship",
      ],
      experience: "7+ Years",
    },
  ];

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

  // Auto-rotate awards
  useEffect(() => {
    if (isHovering) return;

    const interval = setInterval(() => {
      setCurrentAwardIndex((prev) => (prev + 1) % awards.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovering, awards.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen p-4 md:p-8 bg-[#2B2A6B]">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-center mb-16"
        >
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 md:mt-16 py-2 mb-6">
              <Star className="w-5 h-5 text-[#FBB516]" />
              <span className="text-[#FBB516] font-medium">
                Professional Excellence
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-[#FBB516] bg-clip-text text-transparent mb-6">
              Expertise & Recognition
            </h1>

            <p className="text-xl text-white mb-8 max-w-4xl mx-auto md:mx-0 leading-relaxed">
              Victory Mesona's diverse skill set spans{" "}
              <span className="text-[#FBB516] font-bold">
                {experienceYears} years
              </span>{" "}
              across business development, growth hacking, revenue operations,
              leadership, and operational excellence. Her ability to blend
              strategy with practical execution is her{" "}
              <span className="text-[#FBB516] font-bold">super power</span>.
              Victory is a strategic and innovative thinker and an exceptional
              doer!
            </p>

            {/* Experience Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto md:mx-0">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className=" backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <div className="text-3xl font-bold text-[#FBB516]">
                  {experienceYears}+
                </div>
                <div className="text-white">Years Experience</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <div className="text-3xl font-bold text-[#FBB516]">
                  {coreCompetencies.length}
                </div>
                <div className="text-white">Core Competencies</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <div className="text-3xl font-bold text-[#FBB516]">
                  {awards.length}+
                </div>
                <div className="text-white">Major Awards</div>
              </motion.div>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:block"
          >
            <img
              src="/tvm_studio_shot.webp"
              alt="Expertise and Recognition"
              className="rounded-2xl shadow-2xl md:max-w-[500px] w-full h-auto object-cover scale-x-[-1]"
              style={{
                filter:
                  "grayscale(1) brightness(1) sepia(1) hue-rotate(210deg) saturate(8)",
              }}
            />
          </motion.div>
        </motion.div>

        {/* Core Competencies Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-20 "
        >
          <div className="text-center mb-12 ">
            <h2 className="text-4xl font-bold text-white mb-4">
              Core Competencies
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
            {coreCompetencies.map((competency) => (
              <motion.div
                key={competency.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                onHoverStart={() => setActiveSkill(competency.id)}
                onHoverEnd={() => setActiveSkill(null)}
                className="group relative cursor-pointer"
              >
                <div className="bg-[#2B2A6B] to-[#FBB516] backdrop-blur-sm  rounded-3xl p-8 border border-white  hover:border-white/40 transition-all duration-300 h-full">
                  {/* Competency Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div
                      className={`p-4 rounded-2xl bg-gradient-to-r ${competency.color} shadow-lg text-white`}
                    >
                      {competency.icon}
                    </div>
                    <div className="text-right">
                      <div className="text-xs bg-white/20 px-3 py-1 rounded-full text-white">
                        {competency.experience}
                      </div>
                    </div>
                  </div>

                  {/* Competency Title */}
                  <h3 className="text-xl font-bold text-[#FBB516] mb-4 group-hover:text-white transition-colors">
                    {competency.title}
                  </h3>

                  {/* Competency Description */}
                  <p className="text-white text-sm leading-relaxed mb-6">
                    {competency.description}
                  </p>

                  {/* Skills Tags */}
                  <div className="space-y-3">
                    <div className="text-xs text-[#FBB516] font-medium">
                      Key Skills:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {competency.skills.map((skill, idx) => (
                        <motion.span
                          key={idx}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: idx * 0.1 }}
                          className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full text-white transition-colors"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Hover Effect */}
                  <div
                    className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${competency.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none`}
                  ></div>

                  {/* Active Indicator */}
                  <AnimatePresence>
                    {activeSkill === competency.id && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className="absolute -top-2 -right-2"
                      >
                        <div
                          className={`w-6 h-6 rounded-full bg-gradient-to-r ${competency.color} flex items-center justify-center`}
                        >
                          <Zap className="w-3 h-3 text-white" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Awards and Recognition Section */}
       <div className="bg-[#2B2A6B] md:flex md:flex-row flex-col items-center justify-center min-h-screen p-2 md:p-8">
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
                               <p className="text-gray-500 text-sm">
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

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-center"
        >
          <div className="bg-[#2B2A6B] rounded-3xl p-12 border border-white">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Lightbulb className="w-8 h-8 text-white" />
              <h2 className="text-3xl font-bold text-white">
                Strategic Thinking Meets Exceptional Execution
              </h2>
            </div>
            <p className="text-yellow-100 mb-8 max-w-3xl mx-auto text-lg">
              Ready to leverage {experienceYears}+ years of proven expertise in
              driving growth, building strategic partnerships, and delivering
              operational excellence for your next venture?
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-[#683795] px-8 py-4 rounded-full font-bold hover:bg-orange-50 transition-colors inline-flex items-center gap-2"
            >
              <Link to="/contact" className="flex items-center gap-2">
                Let's Collaborate <ChevronRight className="w-5 h-5" />
              </Link>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ExpertiseRecognitionShowcase;
